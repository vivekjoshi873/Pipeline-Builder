import { BaseNode, FormField, FormInput, FormSelect, createOutput } from './BaseNode';

export const InputNode = ({ id, data }) => {
  const onDataChange = data?.onDataChange;
  
  const handleNameChange = (e) => {
    onDataChange?.(id, 'inputName', e.target.value);
  };

  const handleTypeChange = (e) => {
    onDataChange?.(id, 'inputType', e.target.value);
  };

  const outputs = [
    createOutput('value', { 
      title: 'Output Value',
      color: '#3b82f6'
    })
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      nodeType="customInput"
      title="Input"
      outputs={outputs}
      defaultData={{
        inputName: id.replace('customInput-', 'input_'),
        inputType: 'Text'
      }}
      onDataChange={onDataChange}
    >
      <FormField label="Name" required>
        <FormInput
          value={data?.inputName || id.replace('customInput-', 'input_')}
          onChange={handleNameChange}
          placeholder="Enter input name"
        />
      </FormField>
      
      <FormField label="Type">
        <FormSelect
          value={data?.inputType || 'Text'}
          onChange={handleTypeChange}
          options={[
            { value: 'Text', label: 'Text' },
            { value: 'File', label: 'File' },
            { value: 'Number', label: 'Number' },
            { value: 'JSON', label: 'JSON' }
          ]}
        />
      </FormField>
    </BaseNode>
  );
}
