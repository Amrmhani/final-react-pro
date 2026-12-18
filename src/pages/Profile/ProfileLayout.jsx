import { Box, List, ListItemButton, ListItemText, Paper } from '@mui/material'
import React from 'react'
import { Link, Outlet } from 'react-router-dom'

export default function ProfileLayout() {
  return (
    <Box sx={{display:"grid",
        gridTemplateColumns:{xs:'1fr' , md:'250px 1fr'},
        gap:3,
        py:3,
    }}>
      <Paper>
        <List>
            <ListItemButton component={Link} to='/profile'>
                <ListItemText primary="my profile" />
            </ListItemButton>

            <ListItemButton component={Link} to='/profile/orders'>
                <ListItemText primary="my orders"/>
            </ListItemButton>
        </List>
      </Paper>
      <Paper>
        <Outlet />
      </Paper>
    </Box>
  )
}
