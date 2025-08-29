import React from "react";
import { GridToolbarContainer, GridToolbarExport,GridToolbarColumnsButton,GridToolbarFilterButton } from '@mui/x-data-grid';

export default function ToolBar(){
     
    return(
        <GridToolbarContainer>
        <GridToolbarFilterButton/>
      <GridToolbarColumnsButton/>
      <GridToolbarExport/>
    </GridToolbarContainer>
    )
}