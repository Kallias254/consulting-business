# 31: SuperDoc Agent Harness Integration

> [!IMPORTANT]
> **Architecture Layer (Replaces TipTap as Editor Layer — Doc 26 Updated)**
> This document defines how **SuperDoc** plugs into the ScholarCrafted multi-agent harness described in Doc 24 and Doc 26. SuperDoc becomes the `.docx`-aware surface layer. Our existing Python/PydanticAI agent cluster from Doc 24 drives the headless backend via `superdoc-sdk` (Python) or the SuperDoc MCP server.

---

## 1. The Two Surfaces: Headless vs. Browser

SuperDoc has two distinct operating modes, and we use **both**:

```
┌────────────────────────────────────────────────────────────────────────────┐
│                    SCHOLARCRAFTED SUPERDOC TOPOLOGY                        │
├─────────────────────────────┬──────────────────────────────────────────────┤
│  HEADLESS (Server / Agent)  │          BROWSER (Human Review UI)           │
│  superdoc-sdk (Python)      │  SuperDoc Editor in Next.js /admin           │
│  SuperDoc MCP server        │  (mounts via @superdoc/sdk on the server,    │
│  Agent harness reads .docx  │   serves editor in the browser)              │
│  writes tracked changes     │  Faculty: Accept / Reject agent suggestions  │
│  saves revised .docx        │  Margin comments, Word-style UI, AGPL-3.0    │
└─────────────────────────────┴──────────────────────────────────────────────┘
```

**Rule:** Never import the browser `superdoc` package into a Next.js API route. The Node.js `@superdoc/sdk` lives on the server; the editor component lives in the browser. The Python `superdoc-sdk` powers the agent harness entirely outside the browser.

---

## 2. Full Stack Map

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                          SCHOLARCRAFTED PLATFORM STACK                              │
├──────────────────┬──────────────────────────────┬──────────────────────────────────┤
│  FRONTEND        │  BACKEND (Next.js API routes) │  AGENT HARNESS (Python)          │
│  (Browser)       │  + Payload CMS                │  PydanticAI workers              │
├──────────────────┼──────────────────────────────┼──────────────────────────────────┤
│ SuperDoc Browser │ @superdoc/sdk (Node.js)       │ superdoc-sdk (Python)            │
│ Editor           │ Payload CMS Collections:      │ ├─ De-Fuser Agent (Arm A)        │
│ (Accept/Reject   │ ├─ Documents                  │ ├─ Genealogy Agent (Arm B)       │
│  tracked edits)  │ ├─ Projects                   │ ├─ Thesify-Class Style Agent     │
│                  │ ├─ Clients                    │ └─ Global Architect Agent        │
│ React UI for     │ └─ AuditTrail                 │                                  │
│ margin comments  │                               │ Triggered via:                   │
│                  │ Next.js API endpoints:         │ ├─ Payload webhook (afterChange)  │
│                  │ /api/documents/[id]/run-audit │ ├─ SuperDoc MCP (Claude Code /   │
│                  │ /api/documents/[id]/accept    │    Cursor / Windsurf)            │
│                  │ /api/documents/[id]/reject    │ └─ Direct sc-cli commands        │
└──────────────────┴──────────────────────────────┴──────────────────────────────────┘
```

---

## 3. The Document Lifecycle (End-to-End)

```mermaid
sequenceDiagram
    participant Client
    participant PayloadCMS
    participant NodeSDK as @superdoc/sdk (Node.js)
    participant PythonAgent as superdoc-sdk (Python Agent Cluster)
    participant SuperDocBrowser as SuperDoc Browser Editor
    participant Faculty

    Client->>PayloadCMS: Upload .docx via /order portal
    PayloadCMS->>NodeSDK: afterChange hook → trigger audit job
    NodeSDK->>PythonAgent: POST /agent/run-audit {docId, docxPath}
    
    Note over PythonAgent: 1. Opens .docx via superdoc-sdk<br/>2. Extracts text, claims, citations<br/>3. Runs 4-agent diagnostic loop<br/>4. Writes tracked changes back to .docx

    PythonAgent->>NodeSDK: Tracked-change .docx + audit JSON
    NodeSDK->>PayloadCMS: Save revised .docx + AuditTrail record

    Faculty->>SuperDocBrowser: Opens /admin/workbench/[docId]
    SuperDocBrowser->>NodeSDK: GET document (Node.js serves .docx bytes)
    NodeSDK-->>SuperDocBrowser: .docx rendered in SuperDoc Editor

    Faculty->>SuperDocBrowser: Accept / Reject each tracked change
    Faculty->>SuperDocBrowser: Add margin comments where needed
    SuperDocBrowser->>NodeSDK: Save final .docx
    NodeSDK->>PayloadCMS: Mark document status = "FACULTY_APPROVED"

    PayloadCMS->>Client: Deliver Manuscript_TrackChanges.docx + Audit PDF
```

---

## 4. Headless Agent Layer: `superdoc-sdk` (Python)

The agent harness from Doc 24 (Section 3) uses `superdoc-sdk` to read and modify `.docx` files programmatically, without any browser or GUI.

### 4.1 Installation

```bash
pip install superdoc-sdk pydantic-ai httpx
```

### 4.2 Core Agent Loop Pattern

```python
# sc_agents/harness.py
from superdoc_sdk import SuperDoc
from pydantic_ai import Agent
from pydantic import BaseModel
from typing import Literal

# --- Pydantic schemas for structured agent output ---

class ClaimAuditResult(BaseModel):
    claim_text: str
    status: Literal["SUPPORTED", "PARTIAL", "CONTRADICTS", "FABRICATED", "PENDING"]
    source_doi: str | None = None
    page_number: str | None = None
    suggestion: str | None = None

class DocumentAuditReport(BaseModel):
    doc_id: str
    claims: list[ClaimAuditResult]
    genealogy_gaps: list[str]
    style_warnings: list[str]
    architect_alerts: list[str]


# --- Harness entry point ---

async def run_full_audit(docx_path: str, doc_id: str) -> DocumentAuditReport:
    """
    Opens the .docx via SuperDoc SDK, runs all 4 diagnostic agents,
    writes tracked changes back, returns structured audit report.
    """
    doc = SuperDoc(docx_path)

    # 1. Extract document text (SuperDoc gives us structured access)
    full_text = doc.get_text()
    paragraphs = doc.get_paragraphs()

    # 2. Run agents in parallel
    defuser_result = await run_defuser_agent(paragraphs, doc_id)
    genealogy_result = await run_genealogy_agent(full_text, doc_id)
    style_result = await run_style_agent(paragraphs)
    architect_result = await run_architect_agent(full_text, doc_id)

    # 3. Write tracked changes back into the .docx
    for claim in defuser_result:
        if claim.status == "FABRICATED" and claim.suggestion:
            # Insert tracked deletion + tracked insertion
            doc.replace_text(
                original=claim.claim_text,
                replacement=claim.suggestion,
                tracked=True,
                author="ScholarCrafted De-Fuser Agent",
            )

    for warning in style_result:
        # Add margin comment at the flagged phrase
        doc.add_comment(
            text=warning["phrase"],
            comment=f"Style: {warning['suggestion']}",
            author="ScholarCrafted Style Agent",
        )

    # 4. Save the revised .docx
    revised_path = docx_path.replace(".docx", "_agent_revised.docx")
    doc.save(revised_path)

    return DocumentAuditReport(
        doc_id=doc_id,
        claims=defuser_result,
        genealogy_gaps=genealogy_result,
        style_warnings=[w["suggestion"] for w in style_result],
        architect_alerts=architect_result,
    )
```

### 4.3 De-Fuser Agent (Arm A) — PydanticAI + Semantic Scholar

```python
# sc_agents/defuser.py
import httpx
from pydantic_ai import Agent
from sc_agents.harness import ClaimAuditResult

defuser_agent = Agent(
    "gemini-2.0-flash",
    result_type=list[ClaimAuditResult],
    system_prompt="""
    You are a scholarly citation auditor for ScholarCrafted.
    Given a list of paragraphs from an academic manuscript, extract every
    empirical or theoretical claim. For each claim:
    1. State the claim text exactly.
    2. Identify any in-text citation (Author, Year).
    3. Classify as SUPPORTED / PARTIAL / CONTRADICTS / FABRICATED / PENDING.
    4. If FABRICATED or PARTIAL, suggest the authentic foundational source.
    
    Return ONLY the JSON array matching ClaimAuditResult schema.
    """,
)

async def run_defuser_agent(
    paragraphs: list[str], doc_id: str
) -> list[ClaimAuditResult]:
    """Runs claim extraction + citation verification via Semantic Scholar."""
    result = await defuser_agent.run(
        f"Audit these paragraphs from document {doc_id}:\n\n"
        + "\n---\n".join(paragraphs[:40])  # first 40 paragraphs per run
    )

    # Cross-check detected DOIs against Semantic Scholar API
    verified = []
    async with httpx.AsyncClient() as client:
        for claim in result.data:
            if claim.source_doi:
                resp = await client.get(
                    f"https://api.semanticscholar.org/graph/v1/paper/{claim.source_doi}",
                    params={"fields": "title,year,authors,isOpenAccess"},
                    timeout=10,
                )
                if resp.status_code == 200:
                    claim.status = "SUPPORTED"
                else:
                    claim.status = "FABRICATED"
            verified.append(claim)

    return verified
```

### 4.4 Genealogy Agent (Arm B) — Citation Timeline

```python
# sc_agents/genealogy.py
from pydantic_ai import Agent

genealogy_agent = Agent(
    "gemini-2.0-flash",
    result_type=list[str],
    system_prompt="""
    You are a scholarly literature genealogy auditor.
    Given manuscript text, identify all cited publication years and
    return a list of chronological blindspot warnings. Format each as:
    "Gap [START]–[END]: [EXPLANATION of what theoretical debate is missing]"
    """,
)

async def run_genealogy_agent(text: str, doc_id: str) -> list[str]:
    result = await genealogy_agent.run(text[:8000])
    return result.data
```

### 4.5 Style Agent (Thesify-Class)

```python
# sc_agents/style.py
from pydantic import BaseModel
from pydantic_ai import Agent

AI_CADENCE_WORDS = [
    "delve", "testament", "pivotal", "multifaceted", "crucial to note",
    "it is worth noting", "in the realm of", "embark", "unpack", "tapestry",
    "nuanced", "game-changer", "leverage", "synergy",
]

class StyleWarning(BaseModel):
    phrase: str
    category: str  # 'ai_cadence' | 'unhedged_assertion' | 'weak_transition'
    suggestion: str

style_agent = Agent(
    "gemini-2.0-flash",
    result_type=list[StyleWarning],
    system_prompt=f"""
    You are a scholarly style auditor. Flag phrases that:
    1. Sound like AI-generated academic boilerplate: {AI_CADENCE_WORDS}
    2. Make unhedged empirical assertions ("This proves", "clearly shows")
    3. Use weak transitions that break logical flow
    Return JSON matching StyleWarning schema. Only flag real issues.
    """,
)

async def run_style_agent(paragraphs: list[str]) -> list[dict]:
    result = await style_agent.run("\n".join(paragraphs[:20]))
    return [w.model_dump() for w in result.data]
```

---

## 5. SuperDoc MCP: Connecting to Coding Agents (Claude Code / Cursor / Windsurf)

For one-off document edits by Joseph or any ScholarCrafted faculty using their existing AI coding environment, the **SuperDoc MCP server** is the fastest path — no custom agent loop needed.

### 5.1 Setup (one-time, per machine)

```bash
# Install SuperDoc MCP globally
npm install -g @superdoc/mcp

# Start the MCP server (binds to stdio for Claude Code / Cursor)
superdoc-mcp
```

### 5.2 Claude Code / `.mcp.json` Config

```json
{
  "mcpServers": {
    "superdoc": {
      "command": "superdoc-mcp",
      "args": []
    }
  }
}
```

### 5.3 What You Can Do Via MCP (Without Writing Agent Code)

| Task | MCP Tool Call |
|:--|:--|
| Open a `.docx` for editing | `superdoc_open { path: "/home/.../Dobson_Cognella_Proposal.docx" }` |
| Read all paragraph text | `superdoc_get_text { docId }` |
| Replace a phrase (tracked) | `superdoc_replace { docId, original, replacement, tracked: true }` |
| Add a margin comment | `superdoc_add_comment { docId, anchor, comment, author }` |
| Accept all tracked changes | `superdoc_accept_all { docId }` |
| Save revised `.docx` | `superdoc_save { docId, outputPath }` |

> [!TIP]
> **Micah's Cognella Proposal Right Now:** Instead of running the full Python harness, use SuperDoc MCP directly in this Antigravity conversation (or Claude Code). Open `Dobson_Cognella_Proposal.docx`, extract sections, insert tracked editorial suggestions, save `Dobson_Cognella_Proposal_Revised.docx`. Zero agent boilerplate needed.

---

## 6. Browser Editor: SuperDoc in Next.js `/admin/workbench`

The browser editor mounts inside the existing Payload CMS admin — faculty use it to review agent suggestions.

### 6.1 Server Route: Serve Document to Browser

```typescript
// src/app/(payload)/admin/workbench/[docId]/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'
import { SuperDoc } from '@superdoc/sdk'

export async function GET(req: NextRequest, { params }: { params: { docId: string } }) {
  const payload = await getPayload({ config })

  const doc = await payload.findByID({
    collection: 'documents',
    id: params.docId,
    overrideAccess: false,
    user: req.user,
  })

  if (!doc) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  // Load the .docx via Node SDK and return as base64 or presigned URL
  const sdkDoc = new SuperDoc(doc.filePath)
  const docxBytes = await sdkDoc.getBytes()

  return new NextResponse(docxBytes, {
    headers: { 'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' },
  })
}
```

### 6.2 Workbench Page Component

```tsx
// src/app/(payload)/admin/workbench/[docId]/page.tsx
// NOTE: This is a CLIENT component — SuperDoc Browser Editor requires 'use client'
'use client'

import { useEffect, useRef } from 'react'

interface WorkbenchPageProps {
  params: { docId: string }
}

export default function WorkbenchPage({ params }: WorkbenchPageProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Dynamically import SuperDoc Browser package (browser-only)
    import('superdoc').then(({ SuperDoc }) => {
      if (!containerRef.current) return

      const editor = new SuperDoc({
        container: containerRef.current,
        documentUrl: `/api/documents/${params.docId}/file`,
        editable: true,
        trackChanges: true,
        onSave: async (docxBlob: Blob) => {
          const formData = new FormData()
          formData.append('file', docxBlob, 'manuscript.docx')
          await fetch(`/api/documents/${params.docId}/save`, {
            method: 'POST',
            body: formData,
          })
        },
      })

      return () => editor.destroy()
    })
  }, [params.docId])

  return (
    <div className="workbench-layout" style={{ display: 'grid', gridTemplateColumns: '280px 1fr 380px', height: '100vh' }}>
      {/* Column 1: Knowledge & Memory (from Doc 26) */}
      <aside className="knowledge-panel border-r border-zinc-200 overflow-y-auto p-4">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-500 mb-3">Project Memory</h2>
        {/* ProjectMemoryTree component — parses project.yaml */}
      </aside>

      {/* Column 2: SuperDoc Editor Canvas */}
      <main ref={containerRef} className="superdoc-canvas overflow-y-auto" />

      {/* Column 3: Agent Diagnostic Sidebar */}
      <aside className="audit-sidebar border-l border-zinc-200 overflow-y-auto p-4">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-500 mb-3">Agent Audit</h2>
        {/* AuditSidebar component — streams from /api/documents/[id]/audit-stream */}
      </aside>
    </div>
  )
}
```

---

## 7. Payload CMS: Documents Collection Schema

```typescript
// src/collections/Documents.ts
import type { CollectionConfig } from 'payload'

export const Documents: CollectionConfig = {
  slug: 'documents',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'client', 'status', 'updatedAt'],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'client',
      type: 'relationship',
      relationTo: 'users',
      required: true,
    },
    {
      name: 'status',
      type: 'select',
      options: [
        { label: 'Uploaded', value: 'UPLOADED' },
        { label: 'Agent Running', value: 'AGENT_RUNNING' },
        { label: 'Awaiting Faculty Review', value: 'AWAITING_REVIEW' },
        { label: 'Faculty Approved', value: 'FACULTY_APPROVED' },
        { label: 'Delivered', value: 'DELIVERED' },
      ],
      defaultValue: 'UPLOADED',
      required: true,
    },
    {
      // Path on server filesystem (or S3 key)
      name: 'filePath',
      type: 'text',
      admin: { readOnly: true },
    },
    {
      name: 'revisedFilePath',
      type: 'text',
      admin: { readOnly: true },
    },
    {
      name: 'auditReport',
      type: 'json',
      admin: { readOnly: true },
    },
    {
      name: 'projectMemory',
      type: 'json',
      admin: { description: 'Parsed project.yaml, concepts.yaml, debates.yaml' },
    },
  ],
  hooks: {
    afterChange: [
      async ({ doc, operation, req }) => {
        // Trigger Python agent harness when a new document is uploaded
        if (operation === 'create' && doc.filePath) {
          await req.payload.update({
            collection: 'documents',
            id: doc.id,
            data: { status: 'AGENT_RUNNING' },
            req,
          })

          // Fire-and-forget: POST to Python FastAPI worker
          fetch(`${process.env.AGENT_HARNESS_URL}/run-audit`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ docId: doc.id, docxPath: doc.filePath }),
          }).catch(console.error)
        }
      },
    ],
  },
  access: {
    // Faculty and admin can read all; clients read only their own
    read: ({ req: { user } }) => {
      if (!user) return false
      if (user.roles?.includes('admin') || user.roles?.includes('faculty')) return true
      return { client: { equals: user.id } }
    },
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => {
      return user?.roles?.includes('admin') || user?.roles?.includes('faculty')
    },
    delete: ({ req: { user } }) => user?.roles?.includes('admin'),
  },
}
```

---

## 8. Python FastAPI Worker Entry Point

```python
# sc_agents/server.py
from fastapi import FastAPI, BackgroundTasks
from pydantic import BaseModel
from sc_agents.harness import run_full_audit
import httpx

app = FastAPI(title="ScholarCrafted Agent Harness")

PAYLOAD_URL = "http://localhost:3000"
PAYLOAD_API_KEY = "..."  # Admin API key stored in env

class AuditJobRequest(BaseModel):
    docId: str
    docxPath: str

@app.post("/run-audit")
async def run_audit(job: AuditJobRequest, background_tasks: BackgroundTasks):
    """Non-blocking: accepts job, runs audit in background, POSTs results back to Payload."""
    background_tasks.add_task(_run_and_report, job.docId, job.docxPath)
    return {"status": "accepted", "docId": job.docId}

async def _run_and_report(doc_id: str, docx_path: str):
    try:
        report = await run_full_audit(docx_path, doc_id)
        revised_path = docx_path.replace(".docx", "_agent_revised.docx")

        # POST results back to Payload CMS
        async with httpx.AsyncClient() as client:
            await client.patch(
                f"{PAYLOAD_URL}/api/documents/{doc_id}",
                headers={"Authorization": f"users API-Key {PAYLOAD_API_KEY}"},
                json={
                    "status": "AWAITING_REVIEW",
                    "revisedFilePath": revised_path,
                    "auditReport": report.model_dump(),
                },
            )
    except Exception as e:
        # Mark as failed in Payload
        async with httpx.AsyncClient() as client:
            await client.patch(
                f"{PAYLOAD_URL}/api/documents/{doc_id}",
                headers={"Authorization": f"users API-Key {PAYLOAD_API_KEY}"},
                json={"status": "UPLOADED", "auditReport": {"error": str(e)}},
            )
```

---

## 9. Deliverable Export Pipeline

After faculty Accept/Reject in the SuperDoc Browser Editor:

```
Faculty clicks "Export" in /admin/workbench/[docId]
        ↓
Next.js API: /api/documents/[id]/export
        ↓
@superdoc/sdk (Node.js):
  ├── accept_all_tracked() → clean galley version
  └── get_bytes() → Manuscript_Clean_SubmissionReady.docx
        ↓
Python audit report JSON → Pandoc/WeasyPrint PDF
  → ScholarCrafted_Audit_and_Verification_Memo.pdf
        ↓
Payload: status = DELIVERED
        ↓
Email to client:
  ├── Manuscript_TrackChanges_ScholarCrafted.docx (with all tracked edits)
  ├── Manuscript_Clean_SubmissionReady.docx (accepted clean version)
  └── ScholarCrafted_Audit_and_Verification_Memo.pdf
```

---

## 10. What SuperDoc Gives Us vs. Pure TipTap

| Capability | TipTap + `@tiptap-pro/tracked-changes` | SuperDoc |
|:--|:--|:--|
| Native `.docx` rendering | ❌ Needs pandoc roundtrip | ✅ Native |
| Word-compatible Track Changes | ⚠️ TipTap's own format, not Word-native | ✅ Opens/saves real Word revisions |
| Margin comments (Word-style) | ✅ (Pro ext) | ✅ Native |
| Headless `.docx` agent SDK | ❌ Not built for it | ✅ `superdoc-sdk` Python + Node.js |
| MCP server for coding agents | ❌ | ✅ `@superdoc/mcp` |
| Custom ProseMirror extensions | ✅ Full control | ⚠️ Limited (Editor is pre-built) |
| Self-hostable | ✅ MIT (core) | ✅ AGPL-3.0 |
| Cost | $149/mo (TipTap Pro) | Free (self-hosted AGPL) |

> [!NOTE]
> We lose custom ProseMirror nodes (`<claim-node>`, `<citation-flag>`) in the browser. The trade: those audit states live in the **Audit Sidebar** (Column 3) and in the **Payload `auditReport` JSON field** instead of inline ProseMirror marks. The `.docx` itself carries tracked changes + comments, which is what clients open in Word — the correct output format.

---

## 11. Implementation Roadmap (Post-Jan 15)

| Phase | Milestone | Effort |
|:--|:--|:--|
| **P0** | Install SuperDoc MCP → use it NOW for Cognella Proposal editing | 15 min |
| **P1** | Python `superdoc-sdk` harness: `defuser.py` + `style.py` + FastAPI worker | 2–3 days |
| **P2** | Payload `Documents` collection + `afterChange` webhook to Python worker | 1 day |
| **P3** | SuperDoc Browser Editor mounted in `/admin/workbench/[docId]` | 2 days |
| **P4** | Audit sidebar (Column 3) wired to Payload `auditReport` JSON | 2 days |
| **P5** | Export pipeline: clean `.docx` + PDF audit memo | 1 day |
| **P6** | Genealogy Agent (Semantic Scholar API integration) | 2–3 days |
| **P7** | Global Architect Agent (concepts.yaml cross-section sentinel) | 2–3 days |

**Total: ~2–3 weeks post-Jan 15 to full internal workbench MVP.**

---

*Created: Dec 1, 2026 | Status: Architecture Spec — Implementation parked post-Jan 15 (after NC A&T + Wake Forest submissions)*
