import React from "react";
import "../css/app.css";
import { Container, Stack, Box, Typography, Button } from "@mui/material";
import { orange } from "@mui/material/colors";

function App() {
  return <Container sx={{ backgroundColor: orange }}>
    <Stack flexDirection={"column"}>
      <Box sx={{my: 4}}>
         <Typography variant="h4" component={"h4"}>
          Create React App on Typescript with REDUX
         </Typography>
      </Box>
      <Button variant="contained">Contained</Button>
    </Stack>
  </Container>
}

export default App;





