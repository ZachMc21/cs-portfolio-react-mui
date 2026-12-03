import { Box, createTheme, CssBaseline, ThemeProvider } from '@mui/material';
import ConstructionNotice from '../../components/molecules/ConstructionNotice';
import Footer from '../../components/molecules/Footer';
import DocumentTitle from '../../utils/DocumentTitle';

function TextRPG() {
// function TextRPG(isDarkTheme : boolean) {

    DocumentTitle("Text RPG");

	var textRPGTheme = createTheme({
		colorSchemes: {
			light: {
				palette: {
					background: {
						default: "#9dbeb0",
					},
					primary: {
						main: "#9dbeb0",
						contrastText: "#000000",
					},
					secondary: {
						main: "#292929",
						contrastText: "#1ab545",
					},
				},
			}, /* End light mode */
			dark: {
				palette: {
					background: {
						default: "#000000",
					},
					primary: {
						main: "#000000",
						contrastText: "#1ab545",
					},
					secondary: {
						main: "#9dbeb0",
						contrastText: "#292929",
					},
				}
			} /* End dark mode */
		}
	}); /* End createTheme() */
	
	return (
		<>
		<ThemeProvider theme={{textRPGTheme}}>
		<CssBaseline />
			<Box id="text-rpg-parent" sx={{ backgroundImage: "none", backgroundColor: textRPGTheme.palette.background.default }}>
				<ThemeProvider theme={textRPGTheme}>
					<ConstructionNotice title={"Text RPG"} />
					<Footer bgColor="" textColor={textRPGTheme.palette.primary.main} />
				</ThemeProvider>
			</Box>
		</ThemeProvider>
		</>
	);

}

export default TextRPG;