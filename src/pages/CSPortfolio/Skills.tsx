
import { Box, ThemeProvider, Typography } from '@mui/material';
import Footer from '../../components/molecules/Footer';

import DocumentTitle from '../../utils/DocumentTitle';
import NavbarCS from "../../components/organisms/NavbarCS";

import csLight from '../../styles/csLight';
import "../../styles/animations.scss";
import "../../styles/cs-portfolio/main.scss";
import "../../styles/cs-portfolio/skills.scss";

/* logo image imports */
import TSLogo from "../../assets/logos/typescript-128.png";
import MUILogo from "../../assets/logos/mui.svg";
import ViteLogo from "../../assets/logos/vite.svg";
import JekyllLogo from "../../assets/logos/jekyll.png";

import RubyLogo from "../../assets/logos/ruby.png";
import JavaLogo from "../../assets/logos/java.png";
import CPPLogo from "../../assets/logos/c-plus-plus.png";

import MySQLLogo from "../../assets/logos/mysql.png";
import SupabaseLogo from "../../assets/logos/supabase.png";

import JiraLogo from "../../assets/logos/jira.png";
import NotionLogo from "../../assets/logos/notion.svg";

import DockerLogo from "../../assets/logos/docker.svg";
import BashLogo from "../../assets/logos/bash.png";
/* end logo image imports */

function Skills() {

    DocumentTitle("Skills | CS Portfolio");
    
	return (
		<Box sx={{ mt: 12 }}>
        <NavbarCS />
        <ThemeProvider theme={csLight}>

            <Box id="cs-skills-page">
                <Typography className="cs-page-title" variant="h1">
                    Skills
                </Typography>
                <Box id="front-end-container" className="skill-section-container">
                    <Typography  variant="h2" className="rotated" sx={{ color: csLight.palette.secondary.contrastText }}>
                        Front-end
                    </Typography>
                    <Box className="skill-section-parent" id="front-end" sx={{ backgroundColor: csLight.palette.secondary.light }}>
                        <Box id="front-end-core" className="skill-section-child">
                            <Typography variant="h3" sx={{ color: csLight.palette.secondary.contrastText }}>
                                Core
                            </Typography>
                            <Box className="tech-stack-container">
                                <Box className="tech-logo-container"><img className="tech-logo" alt="HTML5 logo" src="https://upload.wikimedia.org/wikipedia/commons/8/80/HTML5_logo_resized.svg" height="40" width="auto" /></Box>
                                <Box className="tech-logo-container"><img className="tech-logo" alt="CSS3 logo" src="https://upload.wikimedia.org/wikipedia/commons/d/d5/CSS3_logo_and_wordmark.svg" height="40" width="auto" /></Box>
                                <Box className="tech-logo-container"><img className="tech-logo" alt="JS5 logo" src="https://upload.wikimedia.org/wikipedia/commons/d/d4/Javascript-shield.svg" height="40" width="auto" /></Box>
                                <Box className="tech-logo-container"><img className="tech-logo" alt="TypeScript logo" src={TSLogo} width={40}/></Box>
                            </Box>
                        </Box> {/* end #front-end-core */}
                        <Box id="front-end-frameworks" className="skill-section-child">
                            <Typography variant="h3" sx={{ color: csLight.palette.secondary.contrastText }}>
                                Frameworks
                            </Typography>
                            <Box className="tech-stack-container">
                                <Box className="tech-logo-container"><img className="tech-logo contrast-bg" alt="React logo" src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg" height="40" width="auto" /></Box>
                                <Box className="tech-logo-container"><img className="tech-logo contrast-bg" alt="TailwindCSS logo" src="https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg" height="40" width="auto" /></Box>
                            </Box>
                        </Box> {/* end #front-end-frameworks */}
                        <Box id="front-end-libraries" className="skill-section-child">
                            <Typography variant="h3" sx={{ color: csLight.palette.secondary.contrastText }}>
                                Libraries
                            </Typography>
                            <Box className="tech-stack-container">
                                <Box className="tech-logo-container"><img className="tech-logo" alt="SASS logo" src="https://upload.wikimedia.org/wikipedia/commons/9/96/Sass_Logo_Color.svg" height="40" width="auto" /></Box>
                                <Box className="tech-logo-container"><img className="tech-logo" alt="J Query logo" src="https://upload.wikimedia.org/wikipedia/commons/8/81/JQuery_logo_text.svg" height="40" width="auto" /></Box>
                            </Box>
                        </Box> {/* end #front-end-libraries */}
                        <Box id="design-languages" className="skill-section-child">
                            <Typography variant="h3" sx={{ color: csLight.palette.secondary.contrastText }}>
                                Design Languages
                            </Typography>
                            <Box id="mui-logo" className="tech-stack-container">
                                <Box className="tech-logo-container"><img className="tech-logo" alt="Material UI logo" src={MUILogo} /></Box>
                            </Box>
                        </Box> {/* end #design-languages */}
                        <Box id="build-tools" className="skill-section-child">
                            <Typography variant="h3" sx={{ color: csLight.palette.secondary.contrastText }}>
                                Build Tools & Site Generators
                            </Typography>
                            <Box className="tech-stack-container">
                                <Box className="tech-logo-container"><img className="tech-logo" alt="Vite logo" src={ViteLogo} height="40" width="auto" /></Box>
                                <Box className="tech-logo-container"><img className="tech-logo" alt="Jekyll logo" src={JekyllLogo} height="40" width="auto" /></Box>
                            </Box>
                        </Box> {/* end #build-tools */}
                    </Box>
                </Box> {/* end #front-end */}

                <Box id="back-end-container" className="skill-section-container">
                    <Typography variant="h2" className="rotated" sx={{ color: csLight.palette.secondary.contrastText }}>
                        Back-end
                    </Typography>
                    <Box className="skill-section-parent" id="back-end" sx={{ backgroundColor: csLight.palette.secondary.light }}>
                        <Box id="back-end-core" className="skill-section-child">
                            <Typography variant="h3" sx={{ color: csLight.palette.secondary.contrastText }}>
                                Core
                            </Typography>
                            <Box id="back-end-core-tech" className="tech-stack-container two-rows">
                                <Box className="tech-stack-row">
                                    <Box className="tech-logo-container"><img className="tech-logo" alt="Python logo" src="https://upload.wikimedia.org/wikipedia/commons/c/c3/Python-logo-notext.svg" height="40" width="auto" /></Box>
                                    <Box className="tech-logo-container"><img className="tech-logo" alt="PHP logo" src="https://upload.wikimedia.org/wikipedia/commons/3/3b/PHP_Logo%2C_text_only.svg" height="40" width="auto" /></Box>
                                    <Box className="tech-logo-container"><img className="tech-logo" alt="Ruby logo" src={RubyLogo} height="40" width="auto" /></Box>
                                </Box>
                                <Box className="tech-stack-row">
                                    <Box className="tech-logo-container"><img className="tech-logo" alt="Java logo" src={JavaLogo} height="40" width="auto" /></Box>
                                    <Box className="tech-logo-container"><img className="tech-logo" alt="C++ logo" src={CPPLogo} height="40" width="auto" /></Box>
                                </Box>
                            </Box>
                        </Box> {/* end #front-end-core */}
                        <Box id="back-end-databases" className="skill-section-child">
                            <Typography variant="h3" sx={{ color: csLight.palette.secondary.contrastText }}>
                                Databases
                            </Typography>
                            <Box className="tech-stack-container">
                                <Box className="tech-logo-container"><img className="tech-logo" alt="MySQL logo" src={MySQLLogo} height="40" width="auto" /></Box>
                                <Box className="tech-logo-container"><img className="tech-logo" alt="PostgreSQL logo" src="https://upload.wikimedia.org/wikipedia/commons/2/29/Postgresql_elephant.svg" height="40" width="auto" /></Box>
                                <Box className="tech-logo-container"><img className="tech-logo" alt="SQLite logo" src="https://upload.wikimedia.org/wikipedia/commons/3/38/SQLite370.svg" height="40" width="auto" /></Box>
                                <Box className="tech-logo-container"><img className="tech-logo" alt="Supabase logo" src={SupabaseLogo} height="40" width="auto" /></Box>
                            </Box>
                        </Box> {/* end #back-end-databses */}
                    </Box>
                </Box> {/* end #back-end */}
                <Box id="other-tech-container" className="skill-section-container">
                    <Typography variant="h2" className="rotated" sx={{ color: csLight.palette.secondary.contrastText }}>
                        Other Technologies
                    </Typography>
                    <Box className="skill-section-parent" id="back-end" sx={{ backgroundColor: csLight.palette.secondary.light }}>
                        <Box id="version-control" className="skill-section-child">
                            <Typography variant="h3" sx={{ color: csLight.palette.secondary.contrastText }}>
                                Version control
                            </Typography>
                            <Box className="tech-stack-container">
                                <Box className="tech-logo-container"><img className="tech-logo" alt="Git logo" src="https://upload.wikimedia.org/wikipedia/commons/a/ad/Git-icon-black.svg" height="40" width="auto" /></Box>
                                <Box className="tech-logo-container"><img className="tech-logo" alt="GitHub logo" src="https://upload.wikimedia.org/wikipedia/commons/c/c2/GitHub_Invertocat_Logo.svg" height="40" width="auto" /></Box>
                            </Box>
                        </Box> {/* end #version-control */}
                        <Box id="project-management" className="skill-section-child">
                            <Typography variant="h3" sx={{ textAlign: "left", color: csLight.palette.secondary.contrastText }}>
                                Project <br /> Management
                            </Typography>
                            <Box className="tech-stack-container">
                                <Box className="tech-logo-container"><img className="tech-logo" alt="Jira logo" src={JiraLogo} height="40" width="auto" /></Box>
                                <Box className="tech-logo-container"><img className="tech-logo" alt="Azure DevOps logo" src="https://upload.wikimedia.org/wikipedia/commons/f/ff/Azure_DevOps_icon.svg" height="40" width="auto" /></Box>
                                <Box className="tech-logo-container"><img className="tech-logo" alt="Notion logo" src={NotionLogo} height="40" width="auto" /></Box>
                                <Box className="tech-logo-container"><img className="tech-logo" alt="Trello logo" src="https://upload.wikimedia.org/wikipedia/commons/8/86/Feather-logos-trello.svg" height="40" width="auto" /></Box>
                            </Box>
                        </Box> {/* end #project-management */}
                        <Box id="deployment" className="skill-section-child">
                            <Typography variant="h3" sx={{ textAlign: "left", color: csLight.palette.secondary.contrastText }}>
                                Deployment
                            </Typography>
                            <Box className="tech-stack-container">
                                <Box className="tech-logo-container"><img className="tech-logo" alt="Linux logo" src="https://upload.wikimedia.org/wikipedia/commons/d/d6/Linux_mascot_tux.png" height="40" width="auto" /></Box>
                                <Box className="tech-logo-container"><img className="tech-logo" alt="Docker logo" src={DockerLogo} height="40" width="auto" /></Box>
                                <Box className="tech-logo-container"><img className="tech-logo" alt="BASH logo" src={BashLogo} height="40" width="auto" /></Box>
                                <Box className="tech-logo-container"><img className="tech-logo" alt="GitHub logo" src="https://upload.wikimedia.org/wikipedia/commons/c/c2/GitHub_Invertocat_Logo.svg" height="40" width="auto" /></Box>
                            </Box>
                        </Box> {/* end #deployment */}
                        <Box id="ides" className="skill-section-child">
                            <Typography variant="h3" sx={{ color: csLight.palette.secondary.contrastText }}>
                                IDEs
                            </Typography>
                            <Box className="tech-stack-container">
                                <Box className="tech-logo-container"><img className="tech-logo" alt="VSCode logo" src="https://upload.wikimedia.org/wikipedia/commons/9/9a/Visual_Studio_Code_1.35_icon.svg" height="40" width="auto" /></Box>
                                <Box className="tech-logo-container"><img className="tech-logo" alt="Visual Studio logo" src="https://upload.wikimedia.org/wikipedia/commons/2/2c/Visual_Studio_Icon_2022.svg" height="40" width="auto" /></Box>
                                <Box className="tech-logo-container"><img className="tech-logo" alt="Eclipse IDE logo" src="https://upload.wikimedia.org/wikipedia/commons/c/cf/Eclipse-SVG.svg" height="40" width="auto" /></Box>
                            </Box>
                        </Box> {/* end #ides */}
                        <Box id="data-science" className="skill-section-child">
                            <Typography variant="h3" sx={{ textAlign: "left", color: csLight.palette.secondary.contrastText }}>
                                Data Science
                            </Typography>
                            <Box className="tech-stack-container">
                                <Box className="tech-logo-container"><img className="tech-logo" alt="Jupyter Notebooks logo" src="https://upload.wikimedia.org/wikipedia/commons/3/38/Jupyter_logo.svg" height="40" width="auto" /></Box>
                                <Box className="tech-logo-container"><img className="tech-logo" alt="SciKitLearn logo" src="https://matplotlib.org/3.6.0/_images/sphx_glr_logos2_002_2_0x.png" height="40" width="auto" /></Box>
                                <Box className="tech-logo-container"><img className="tech-logo" alt="Pandas logo" src="https://pandas.pydata.org/static/img/pandas_mark.svg" height="40" width="auto" /></Box>
                            </Box>
                        </Box> {/* end #data-science */}
                        <Box id="design" className="skill-section-child">
                            <Typography variant="h3" sx={{ color: csLight.palette.secondary.contrastText }}>
                                Design
                            </Typography>
                            <Box className="tech-stack-container">
                                <Box className="tech-logo-container"><img className="tech-logo" alt="Figma logo" src="https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg" height="40" width="auto" /></Box>
                                <Box className="tech-logo-container"><img className="tech-logo" alt="Canva Affinity logo" src="https://upload.wikimedia.org/wikipedia/commons/c/cf/Affinity_%28App%29_Logo.svg" height="40" width="auto" /></Box>
                            </Box>
                        </Box> {/* end #design */}
                    </Box>
                </Box> {/* end other technologies */}
                <Box id="other-skills-container" className="skill-section-container">
                    <Typography variant="h2" className="rotated" sx={{ color: csLight.palette.secondary.contrastText }}>
                        Other Skills
                    </Typography>
                    <Box className="skill-section-parent broad-skills" sx={{ backgroundColor: csLight.palette.secondary.light }}>
                        <Box className="broad-skill-container">
                            <Typography className="other-skill" sx={{ color: csLight.palette.secondary.contrastText }}>
                                Responsive design
                            </Typography>
                            <Typography className="other-skill" sx={{ color: csLight.palette.secondary.contrastText }}>
                                Mobile-first design
                            </Typography>
                            <Typography className="other-skill" sx={{ color: csLight.palette.secondary.contrastText }}>
                                RESTful APIs
                            </Typography>
                            <Typography className="other-skill" sx={{ color: csLight.palette.secondary.contrastText }}>
                                Web Accessibility - WCAG2 & WAVE
                            </Typography>
                            <Typography className="other-skill" sx={{ color: csLight.palette.secondary.contrastText }}>
                                Relational database design
                            </Typography>
                            <Typography className="other-skill" sx={{ color: csLight.palette.secondary.contrastText }}>
                                Agile software development
                            </Typography>
                            <Typography className="other-skill" sx={{ color: csLight.palette.secondary.contrastText }}>
                                Test-driven development
                            </Typography>
                            <Typography className="other-skill" sx={{ color: csLight.palette.secondary.contrastText }}>
                                Object-oriented programming
                            </Typography>
                            <Typography className="other-skill" sx={{ color: csLight.palette.secondary.contrastText }}>
                                Debugging
                            </Typography>
                            <Typography className="other-skill" sx={{ color: csLight.palette.secondary.contrastText }}>
                                Problem solving
                            </Typography>
                            <Typography className="other-skill" sx={{ color: csLight.palette.secondary.contrastText }}>
                                Technical documentation
                            </Typography>
                            <Typography className="other-skill" sx={{ color: csLight.palette.secondary.contrastText }}>
                                Communication and teamwork
                            </Typography>
                        </Box>
                    </Box>
                </Box> {/* end other skills */}
            </Box>

            <Footer bgColor="" textColor="csLight.palette.secondary.contrastText" />

        </ThemeProvider>
		</Box>
	);

}

export default Skills;