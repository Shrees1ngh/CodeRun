const express = require('express');
const cors = require('cors');
const { executeLocally } = require('./localCompilerService');

const app = express();
const PORT = process.env.PORT || 5005;

app.use(cors());
app.use(express.json());

// Main run endpoint (No authentication needed for the standalone sandbox)
app.post('/api/run', async (req, res) => {
  try {
    const { source_code, language_id, stdin } = req.body;

    if (!source_code) {
      return res.status(400).json({
        success: false,
        message: 'Missing source code content.'
      });
    }

    if (!language_id) {
      return res.status(400).json({
        success: false,
        message: 'Missing language_id field.'
      });
    }

    console.log(`Running code for language ID: ${language_id}...`);
    const result = await executeLocally(source_code, language_id, stdin || '');

    return res.status(200).json({
      success: true,
      output: result.stdout,
      stderr: result.stderr,
      compile_output: result.compile_output,
      executionTime: result.time,
      memory: result.memory,
      status: result.status
    });
  } catch (error) {
    console.error('Compiler error:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Internal compilation server error.'
    });
  }
});

app.listen(PORT, () => {
  console.log(`Code Execution Sandbox Backend running on port ${PORT}`);
});
