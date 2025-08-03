import React, { useState } from 'react';
import { Card, Select, Button, Typography, Tabs, Space } from 'antd';
import { CopyOutlined, DownloadOutlined } from '@ant-design/icons';

const { Text } = Typography;

interface CodeGeneratorProps {
  endpoint: string;
  method: string;
  parameters?: Record<string, any>;
}

function CodeGenerator({ endpoint, method, parameters = {} }: CodeGeneratorProps) {
  const [selectedLanguage, setSelectedLanguage] = useState('javascript');

  const generateCode = (language: string) => {
    const examples = {
      javascript: `// JavaScript (Fetch API)
fetch('${endpoint}', {
  method: '${method}',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer YOUR_API_KEY'
  },
  ${method !== 'GET' ? `body: JSON.stringify(${JSON.stringify(parameters, null, 2)})` : ''}
})
.then(response => response.json())
.then(data => console.log(data))
.catch(error => console.error('Error:', error));`,

      python: `# Python (requests)
import requests

url = "${endpoint}"
headers = {
    "Content-Type": "application/json",
    "Authorization": "Bearer YOUR_API_KEY"
}

${method !== 'GET' ? `data = ${JSON.stringify(parameters, null, 2)}

response = requests.${method.toLowerCase()}(url, headers=headers, json=data)` : 
`response = requests.${method.toLowerCase()}(url, headers=headers)`}
print(response.json())`,

      curl: `# cURL
curl -X ${method} "${endpoint}" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  ${method !== 'GET' ? `-d '${JSON.stringify(parameters)}'` : ''}`,

      nodejs: `// Node.js (axios)
const axios = require('axios');

const config = {
  method: '${method.toLowerCase()}',
  url: '${endpoint}',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer YOUR_API_KEY'
  },
  ${method !== 'GET' ? `data: ${JSON.stringify(parameters, null, 2)}` : ''}
};

axios(config)
.then(response => console.log(response.data))
.catch(error => console.error(error));`,

      php: `<?php
// PHP (cURL)
$curl = curl_init();

curl_setopt_array($curl, array(
  CURLOPT_URL => '${endpoint}',
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => '${method}',
  CURLOPT_HTTPHEADER => array(
    'Content-Type: application/json',
    'Authorization: Bearer YOUR_API_KEY'
  ),
  ${method !== 'GET' ? `CURLOPT_POSTFIELDS => '${JSON.stringify(parameters)}',` : ''}
));

$response = curl_exec($curl);
curl_close($curl);
echo $response;
?>`,

      go: `// Go
package main

import (
    "bytes"
    "encoding/json"
    "fmt"
    "net/http"
    "io/ioutil"
)

func main() {
    url := "${endpoint}"
    
    ${method !== 'GET' ? `data := map[string]interface{}{${Object.entries(parameters).map(([key, value]) => `\n        "${key}": ${JSON.stringify(value)},`).join('')}\n    }
    
    jsonData, _ := json.Marshal(data)
    
    req, _ := http.NewRequest("${method}", url, bytes.NewBuffer(jsonData))` : 
    `req, _ := http.NewRequest("${method}", url, nil)`}
    
    req.Header.Set("Content-Type", "application/json")
    req.Header.Set("Authorization", "Bearer YOUR_API_KEY")
    
    client := &http.Client{}
    resp, _ := client.Do(req)
    defer resp.Body.Close()
    
    body, _ := ioutil.ReadAll(resp.Body)
    fmt.Println(string(body))
}`,
    };

    return examples[language as keyof typeof examples] || examples.javascript;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generateCode(selectedLanguage));
  };

  const handleDownload = () => {
    const code = generateCode(selectedLanguage);
    const extensions = {
      javascript: 'js',
      python: 'py',
      curl: 'sh',
      nodejs: 'js',
      php: 'php',
      go: 'go',
    };
    const extension = extensions[selectedLanguage as keyof typeof extensions] || 'txt';
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `api-example.${extension}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Card
      title={
        <Space>
          <span>代碼範例</span>
          <Select
            value={selectedLanguage}
            onChange={setSelectedLanguage}
            style={{ width: 120 }}
            size="small"
          >
            <Select.Option value="javascript">JavaScript</Select.Option>
            <Select.Option value="python">Python</Select.Option>
            <Select.Option value="curl">cURL</Select.Option>
            <Select.Option value="nodejs">Node.js</Select.Option>
            <Select.Option value="php">PHP</Select.Option>
            <Select.Option value="go">Go</Select.Option>
          </Select>
        </Space>
      }
      extra={
        <Space>
          <Button type="text" icon={<CopyOutlined />} onClick={handleCopy}>
            複製
          </Button>
          <Button type="text" icon={<DownloadOutlined />} onClick={handleDownload}>
            下載
          </Button>
        </Space>
      }
    >
      <pre style={{
        background: '#f8f9fa',
        padding: '16px',
        borderRadius: '8px',
        fontSize: '12px',
        overflow: 'auto',
        maxHeight: '400px',
        margin: 0,
      }}>
        {generateCode(selectedLanguage)}
      </pre>
    </Card>
  );
}

export default CodeGenerator;