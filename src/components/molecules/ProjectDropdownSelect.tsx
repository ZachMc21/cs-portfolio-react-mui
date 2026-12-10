import { Box, FormControl, InputLabel, MenuItem, Select, Typography, type SelectChangeEvent } from "@mui/material";
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import React, { useEffect } from "react";
import "../../styles/cs-portfolio/projects-dropdown.scss";
import NotFound from "../../pages/NotFound/NotFound";

export default function ProjectDropdownSelect() {
  var selectedFieldValue: string;
  const [selectedField, setSelectedField] = React.useState('');

  const handleChange = (event: SelectChangeEvent) => {
    //console.log(event);
    setSelectedField(event.target.value as string);
    selectedFieldValue = event.target.value;
    //console.log(selectedFieldValue);
    renderSwitch(selectedFieldValue);
  };


  function renderSwitch(selected: string) {
    var e = document.getElementById("project-dropdown-container")!;
    e.style.marginBottom = "1rem";
    switch(selected) {
      case "webdev":
        console.log("Showing webdev projects");
        hideExcept("webdev");
        return;
      case "swe":
        console.log("Showing swe projects");
        hideExcept("swe");
        return;
      case "data": 
        console.log("Showing data projects");
        hideExcept("data");
        return;  
      case "gamedev":
        console.log("Showing gamedev projects");
        hideExcept("gamedev");
        return;
      default:
        <NotFound/>
    };
  }

  function hideExcept(selected: string) {
    console.log("Hiding all elements except " + selected);
    var menuItems: Array<HTMLElement> = [];
    var menuItemsTemp: HTMLCollectionOf<Element> = document.getElementsByClassName("projects-category");
    for(var i=0; i<menuItemsTemp.length; i++) {
      menuItems[i] = menuItemsTemp[i] as HTMLElement;
      if(menuItems[i].id==(selected+"-container")) {
        menuItems[i].style.display = "block";
      }
      else {
        menuItems[i].style.display = "none";
      }
    }
  }

  //Fix MUI FormControl/Select accessibility problems
  // WAVE says "A form control does not have a corresponding label" without this code
  useEffect(() => {
    var elements : HTMLCollectionOf<Element> = document.getElementsByClassName("MuiSelect-nativeInput")!;
    if(elements) {
      for(let i=0; i<elements.length; i++) {
        elements[i].setAttribute("aria-hidden", "false");
        elements[i].setAttribute("tabindex", "0");
        //elements[i].setAttribute("display", "none");
        elements[i].setAttribute("aria-labelledby", "project-select-label");
      }
    }
  });

  return (
    <Box id="project-dropdown-container" sx={{ mt: 0, mx: "auto", mb: "100vh", pt: 2, px: 3, borderColor: "#165057", borderStyle: "solid", borderWidth: "0.15rem" }}>
      <FormControl id="project-dropdown-formcontrol"
          sx={{ width: "14rem", height: "2rem" }}>
        <InputLabel id="project-select-label" htmlFor="project-select">Choose a field...</InputLabel>
        <Select
          id="project-select"
          labelId="project-select-label"
          value={selectedField}
          onChange={handleChange}
          aria-labelledby="project-select-label"
          variant="standard"
          IconComponent={(props) => (<KeyboardArrowDownIcon {...props}/>)}
          disableUnderline
          sx={{ pr: 1 }}
        >
          <MenuItem value={"webdev"} className="cs-menu-option">
            <Typography className="dropdown">Web Development</Typography>
          </MenuItem>
          <MenuItem value={"swe"} className="cs-menu-option">
            <Typography className="dropdown">Software Engineering</Typography>
          </MenuItem>
          <MenuItem value={"data"} className="cs-menu-option">
            <Typography className="dropdown">Data Science</Typography>
          </MenuItem>
          <MenuItem value={"gamedev"} className="cs-menu-option">
            <Typography className="dropdown">Game Development</Typography>
          </MenuItem>
        </Select>
      </FormControl>
      
    </Box>
  );
}