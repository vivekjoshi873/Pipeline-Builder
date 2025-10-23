import { BaseNode, FormField, FormInput, FormSelect, createInput } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  const onDataChange = data?.onDataChange;
  
  const handleNameChange = (e) => {
    onDataChange?.(id, 'outputName', e.target.value);
  };

  const handleTypeChange = (e) => {
    onDataChange?.(id, 'outputType', e.target.value);
  };

  const inputs = [
    createInput('value', { 
      title: 'Input Value',
      color: '#10b981'
    })
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      nodeType="customOutput"
      title="Output"
      inputs={inputs}
      defaultData={{
        outputName: id.replace('customOutput-', 'output_'),
        outputType: 'Text'
      }}
      onDataChange={onDataChange}
    >
      <FormField label="Name" required>
        <FormInput
          value={data?.outputName || id.replace('customOutput-', 'output_')}
          onChange={handleNameChange}
          placeholder="Enter output name"
        />
      </FormField>
      
      <FormField label="Type">
        <FormSelect
          value={data?.outputType || 'Text'}
          onChange={handleTypeChange}
          options={[
            { value: 'Text', label: 'Text' },
            { value: 'Image', label: 'Image' },
            { value: 'File', label: 'File' },
            { value: 'JSON', label: 'JSON' }
          ]}
        />
      </FormField>
    </BaseNode>
  );
}
