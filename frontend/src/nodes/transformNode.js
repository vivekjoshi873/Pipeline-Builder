import { BaseNode, FormField, FormInput, FormSelect, createInput, createOutput } from './BaseNode';

export const TransformNode = ({ id, data }) => {
  const onDataChange = data?.onDataChange;
  
  const handleTransformChange = (e) => {
    onDataChange?.(id, 'transform', e.target.value);
  };

  const handleScriptChange = (e) => {
    onDataChange?.(id, 'script', e.target.value);
  };

  const handleOutputFormatChange = (e) => {
    onDataChange?.(id, 'outputFormat', e.target.value);
  };

  const inputs = [
    createInput('data', { 
      title: 'Input Data',
      color: '#3b82f6'
    })
  ];

  const outputs = [
    createOutput('transformed', { 
      title: 'Transformed Data',
      color: '#10b981'
    })
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      nodeType="transform"
      title="Data Transform"
      inputs={inputs}
      outputs={outputs}
      defaultData={{
        transform: 'uppercase',
        script: '',
        outputFormat: 'json'
      }}
      onDataChange={onDataChange}
    >
      <FormField label="Transform Type">
        <FormSelect
          value={data?.transform || 'uppercase'}
          onChange={handleTransformChange}
          options={[
            { value: 'uppercase', label: 'Uppercase' },
            { value: 'lowercase', label: 'Lowercase' },
            { value: 'trim', label: 'Trim Whitespace' },
            { value: 'reverse', label: 'Reverse String' },
            { value: 'json_parse', label: 'Parse JSON' },
            { value: 'json_stringify', label: 'Stringify JSON' },
            { value: 'custom', label: 'Custom Script' }
          ]}
        />
      </FormField>
      
      {data?.transform === 'custom' && (
        <FormField label="Custom Script">
          <FormInput
            value={data?.script || ''}
            onChange={handleScriptChange}
            placeholder="return data.map(item => item.toUpperCase())"
          />
        </FormField>
      )}
      
      <FormField label="Output Format">
        <FormSelect
          value={data?.outputFormat || 'json'}
          onChange={handleOutputFormatChange}
          options={[
            { value: 'json', label: 'JSON' },
            { value: 'csv', label: 'CSV' },
            { value: 'xml', label: 'XML' },
            { value: 'text', label: 'Plain Text' }
          ]}
        />
      </FormField>
    </BaseNode>
  );
}
