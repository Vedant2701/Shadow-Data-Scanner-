import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Card,
  CardContent,
  Button,
  FormControl,
  FormLabel,
  LinearProgress,
  RadioGroup,
  FormControlLabel,
  Radio,
  Box,
  Tabs,
  Tab,
} from '@mui/material';

function TabPanel(props) {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`tabpanel-${index}`}
      aria-labelledby={`tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ pt: 2 }}>{children}</Box>}
    </div>
  );
}

function App() {
  const [uploadResponse, setUploadResponse] = useState(null);
  const [fileContent, setFileContent] = useState('');
  const [jsonOutput, setJsonOutput] = useState(null);
  const [displayMode, setDisplayMode] = useState('highlight'); // 'highlight' or 'mask'
  const [tabValue, setTabValue] = useState(0);
  const [loading, setLoading] = useState(false);

  // Handle file upload
  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Validate file extension
    if (!file.name.toLowerCase().endsWith('.txt')) {
      alert('Only .txt files are allowed');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    try {
      setLoading(true);
      const response = await fetch('/api/get-sensitive-info', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      if (response.ok) {
        setUploadResponse(data.message);
        setFileContent(data.sensitive_info);
        setJsonOutput(data);
        setLoading(false);
      } else {
        setUploadResponse(data.error || 'Error uploading file');
        setFileContent('');
        setJsonOutput(data);
        setLoading(false);
      }
    } catch (error) {
      console.error('Error uploading file:', error);
      setUploadResponse('Error uploading file');
      setFileContent('');
      setJsonOutput(null);
      setLoading(false);
    }
  };

  // Highlight text within angular brackets
  const highlightContent = (text) => {
    const regex = /(<#.*#>)/g;
    const parts = text.split(regex);
    return parts.map((part, index) => {
      if (regex.test(part)) {
        return (
          <span 
            key={index} 
            style={{ 
              backgroundColor: '#FF4081', // Bold hot pink
              color: '#000000',           // Black text for contrast
              padding: '0 4px', 
              borderRadius: '4px',
              fontWeight: 'bold'
            }}
          >
            {part.replace(/<# /g, '').replace(/ #>/g, '')}
          </span>
        );
      }
      return <span key={index}>{part}</span>;
    });
  };

  // Mask text within angular brackets
  const maskContent = (text) => {
    return text.replace(/<#.*#>/g, '************');
  };

  // Handle display mode change
  const handleModeChange = (event) => {
    setDisplayMode(event.target.value);
  };

  // Handle Tab change
  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  return (
    <>
      <AppBar
        position="static"
        sx={{
          background: 'linear-gradient(90deg, #1d1d1d 30%, #121212 90%)',
          paddingX: 2,
        }}
      >
        <Toolbar>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <img
              src="/logo.svg"
              alt="Logo"
              style={{ width: 40, height: 40, marginRight: 10 }}
            />
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                Shadow Data Scanner
              </Typography>
              <Typography variant="subtitle2" sx={{ fontStyle: 'italic' }}>
                by Access Denied
              </Typography>
            </Box>
          </Box>
        </Toolbar>
      </AppBar>

      <Container sx={{ marginTop: 4, marginBottom: 4 }}>
        {/* Upload Section */}
        <Card sx={{ padding: 2, marginBottom: 3 }}>
          <CardContent>
            <Typography variant="h5" gutterBottom>
              Upload Log File
            </Typography>
            <Button variant="contained" color="primary" component="label">
              Upload File
              <input type="file" accept=".txt" hidden onChange={handleFileUpload} />
            </Button>
            {uploadResponse && (
              <Typography variant="body1" sx={{ marginTop: 2 }}>
                {uploadResponse}
              </Typography>
            )}
          </CardContent>
        </Card>
        {loading && <LinearProgress />}

        {/* Tabs Section */}
        {(jsonOutput || fileContent) && (
          <>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
              <Tabs value={tabValue} onChange={handleTabChange}>
                {/* <Tab label="JSON Output" id="tab-0" aria-controls="tabpanel-0" /> */}
                <Tab label="File Content" id="tab-0" aria-controls="tabpanel-0" />
              </Tabs>
            </Box>
            {/* <TabPanel value={tabValue} index={0}>
              {jsonOutput && (
                <Card sx={{ padding: 2, marginBottom: 3 }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      JSON Output
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ whiteSpace: 'pre-wrap', fontFamily: 'monospace' }}
                    >
                      {JSON.stringify(jsonOutput, null, 2)}
                    </Typography>
                  </CardContent>
                </Card>
              )}
            </TabPanel> */}
            <TabPanel value={tabValue} index={0}>
              {fileContent && (
                <>
                  <Card sx={{ padding: 2, marginBottom: 3 }}>
                    <CardContent>
                      <FormControl component="fieldset">
                        <FormLabel component="legend">Display Mode</FormLabel>
                        <RadioGroup
                          row
                          value={displayMode}
                          onChange={handleModeChange}
                          sx={{ mt: 1 }}
                        >
                          <FormControlLabel
                            value="highlight"
                            control={<Radio />}
                            label="Highlighted"
                          />
                          <FormControlLabel
                            value="mask"
                            control={<Radio />}
                            label="Masked"
                          />
                        </RadioGroup>
                      </FormControl>
                    </CardContent>
                  </Card>
                  <Card sx={{ padding: 2 }}>
                    <CardContent>
                      <Typography variant="h6" gutterBottom>
                        File Content
                      </Typography>
                      <Typography variant="body1" component="div" sx={{ whiteSpace: 'pre-wrap' }}>
                        {displayMode === 'highlight'
                          ? highlightContent(fileContent)
                          : maskContent(fileContent)}
                      </Typography>
                    </CardContent>
                  </Card>
                </>
              )}
            </TabPanel>
          </>
        )}
      </Container>
      </>
  );
}

export default App;
