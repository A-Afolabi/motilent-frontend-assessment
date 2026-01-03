import React, { useState } from "react";
import "./App.scss";
import { Sidebar } from "./components/Sidebar/Sidebar";
import { Grid } from './components/Grid/Grid'

export function App() {
  const [rows, setRows] = useState(3)
  const [cols, setCols] = useState(3)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  return (
    <div className="App">
      <Sidebar
        rows={rows}
        cols={cols}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed((v) => !v)}
        onRowsChange={setRows}
        onColsChange={setCols}
      />
      <main className="App_main">
        <Grid rows={rows} cols={cols} />
      </main>
    </div>
  )
}
