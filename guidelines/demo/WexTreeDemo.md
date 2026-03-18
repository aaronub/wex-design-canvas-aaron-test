# WexTree Demo

This file contains the implementation examples for the WexTree component.

```tsx
import * as React from "react";
import { WexTree, type TreeNode } from "@wex/components-react/data-display";
import { Folder, File, FileText, Image, Settings, Users, Mail, Calendar } from "lucide-react";

const basicNodes: TreeNode[] = [
  {
    key: "documents",
    label: "Documents",
    icon: <Folder className="h-4 w-4" />,
    children: [
      {
        key: "work",
        label: "Work",
        icon: <Folder className="h-4 w-4" />,
        children: [
          { key: "report", label: "Report.pdf", icon: <FileText className="h-4 w-4" /> },
          { key: "presentation", label: "Presentation.pptx", icon: <File className="h-4 w-4" /> },
        ],
      },
      {
        key: "personal",
        label: "Personal",
        icon: <Folder className="h-4 w-4" />,
        children: [
          { key: "resume", label: "Resume.docx", icon: <FileText className="h-4 w-4" /> },
          { key: "photo", label: "Photo.jpg", icon: <Image className="h-4 w-4" /> },
        ],
      },
    ],
  },
  {
    key: "downloads",
    label: "Downloads",
    icon: <Folder className="h-4 w-4" />,
    children: [
      { key: "installer", label: "Installer.exe", icon: <File className="h-4 w-4" /> },
      { key: "archive", label: "Archive.zip", icon: <File className="h-4 w-4" /> },
    ],
  },
];

const settingsNodes: TreeNode[] = [
  {
    key: "settings",
    label: "Settings",
    icon: <Settings className="h-4 w-4" />,
    children: [
      { key: "account", label: "Account", icon: <Users className="h-4 w-4" /> },
      { key: "notifications", label: "Notifications", icon: <Mail className="h-4 w-4" /> },
      { key: "calendar", label: "Calendar", icon: <Calendar className="h-4 w-4" /> },
    ],
  },
  {
    key: "users",
    label: "Users",
    icon: <Users className="h-4 w-4" />,
    children: [
      { key: "admin", label: "Admin" },
      { key: "moderator", label: "Moderator" },
      { key: "member", label: "Member" },
    ],
  },
];

export default function WexTreeDemo() {
  const [singleSelected, setSingleSelected] = React.useState<string | null>(null);
  const [multipleSelected, setMultipleSelected] = React.useState<string[] | null>(null);
  const [checkboxSelected, setCheckboxSelected] = React.useState<string[] | null>(null);
  const [filterSelected, setFilterSelected] = React.useState<string | null>(null);

  return (
    <>
      {/* BASIC TREE (BROWSE ONLY) */}
      <WexTree
        nodes={basicNodes}
        aria-label="File browser"
      />

      {/* SINGLE SELECTION */}
      <WexTree
        nodes={settingsNodes}
        selectionMode="single"
        value={singleSelected}
        onValueChange={(val) => setSingleSelected(val as string | null)}
        aria-label="Settings tree with single selection"
      />
      <p className="text-xs text-muted-foreground">
        Selected: {singleSelected || "(none)"}
      </p>

      {/* MULTIPLE SELECTION */}
      <WexTree
        nodes={settingsNodes}
        selectionMode="multiple"
        value={multipleSelected}
        onValueChange={(val) => setMultipleSelected(val as string[] | null)}
        aria-label="Settings tree with multiple selection"
      />
      <p className="text-xs text-muted-foreground">
        Selected: {multipleSelected?.join(", ") || "(none)"}
      </p>

      {/* CHECKBOX SELECTION */}
      <WexTree
        nodes={basicNodes}
        selectionMode="checkbox"
        value={checkboxSelected}
        onValueChange={(val) => setCheckboxSelected(val as string[] | null)}
        aria-label="File tree with checkbox selection"
      />
      <p className="text-xs text-muted-foreground">
        Selected: {checkboxSelected?.length || 0} items
      </p>

      {/* FILTER */}
      <WexTree
        nodes={basicNodes}
        selectionMode="single"
        value={filterSelected}
        onValueChange={(val) => setFilterSelected(val as string | null)}
        aria-label="Searchable file tree"
      >
        <WexTree.Header>
          <WexTree.Filter placeholder="Search files..." />
        </WexTree.Header>
        <WexTree.List />
        <WexTree.Empty>No files found</WexTree.Empty>
      </WexTree>
      <p className="text-xs text-muted-foreground">
        Try searching for "Report" or "Photo"
      </p>
    </>
  );
}
```
