import { BaseNode, FormField, FormInput, FormSelect, createInput, createOutput } from './BaseNode';

export const APINode = ({ id, data }) => {
  const onDataChange = data?.onDataChange;
  
  const handleUrlChange = (e) => {
    onDataChange?.(id, 'url', e.target.value);
  };

  const handleMethodChange = (e) => {
    onDataChange?.(id, 'method', e.target.value);
  };

  const handleHeadersChange = (e) => {
    onDataChange?.(id, 'headers', e.target.value);
  };

  const inputs = [
    createInput('data', { 
      title: 'Request Data',
      color: '#3b82f6',
      top: '25%'
    }),
    createInput('auth', { 
      title: 'Auth Token',
      color: '#8b5cf6',
      top: '75%'
    })
  ];

  const outputs = [
    createOutput('response', { 
      title: 'API Response',
      color: '#10b981'
    }),
    createOutput('status', { 
      title: 'Status Code',
      color: '#f59e0b',
      top: '70%'
    })
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      nodeType="api"
      title="API Request"
      inputs={inputs}
      outputs={outputs}
      defaultData={{
        url: 'https://api.example.com',
        method: 'GET',
        headers: '{"Content-Type": "application/json"}'
      }}
      onDataChange={onDataChange}
    >
      <FormField label="URL" required>
        <FormInput
          value={data?.url || 'https://api.example.com'}
          onChange={handleUrlChange}
          placeholder="https://api.example.com/endpoint"
        />
      </FormField>
      
      <FormField label="Method">
        <FormSelect
          value={data?.method || 'GET'}
          onChange={handleMethodChange}
          options={[
            { value: 'GET', label: 'GET' },
            { value: 'POST', label: 'POST' },
            { value: 'PUT', label: 'PUT' },
            { value: 'DELETE', label: 'DELETE' },
            { value: 'PATCH', label: 'PATCH' }
          ]}
        />
      </FormField>
      
      <FormField label="Headers (JSON)">
        <FormInput
          value={data?.headers || '{"Content-Type": "application/json"}'}
          onChange={handleHeadersChange}
          placeholder='{"Content-Type": "application/json"}'
        />
      </FormField>
    </BaseNode>
  );
}
