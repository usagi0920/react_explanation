"use client"

import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";

export function SampleappView() {

  return (
    <div style={{ maxWidth: 400, margin: "40px auto", textAlign: "center" }}>
      <h1>カウンター</h1>
      <p style={{ fontSize: 32 }}>1</p>
      <TextField id="outlined-basic" label="Outlined" variant="outlined" />
      <Button variant="contained">ボタン</Button>

    </div>
  )
}