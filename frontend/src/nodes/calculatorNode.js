import { BaseNode, FormField, FormInput, FormSelect, createInput, createOutput } from './BaseNode';

export const CalculatorNode = ({ id, data }) => {
  const onDataChange = data?.onDataChange;
  
  const handleOperationChange = (e) => {
    onDataChange?.(id, 'operation', e.target.value);
  };

  const handleValueChange = (e) => {
    onDataChange?.(id, 'value', parseFloat(e.target.value));
  };

  const inputs = [
    createInput('a', { 
      title: 'Value A',
      color: '#3b82f6',
      top: '30%'
    }),
    createInput('b', { 
      title: 'Value B',
      color: '#8b5cf6',
      top: '70%'
    })
  ];

  const outputs = [
    createOutput('result', { 
      title: 'Calculation Result',
      color: '#10b981'
    })
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      nodeType="calculator"
      title="Calculator"
      inputs={inputs}
      outputs={outputs}
      defaultData={{
        operation: 'add',
        value: 0
      }}
      onDataChange={onDataChange}
    >
      <FormField label="Operation">
        <FormSelect
          value={data?.operation || 'add'}
          onChange={handleOperationChange}
          options={[
            { value: 'add', label: 'Add (+)', color: '#10b981' },
            { value: 'subtract', label: 'Subtract (-)', color: '#ef4444' },
            { value: 'multiply', label: 'Multiply (×)', color: '#3b82f6' },
            { value: 'divide', label: 'Divide (÷)', color: '#8b5cf6' },
            { value: 'power', label: 'Power (^)', color: '#f59e0b' }
          ]}
        />
      </FormField>
      
      <FormField label="Default Value">
        <FormInput
          type="number"
          value={data?.value || 0}
          onChange={handleValueChange}
          placeholder="Default value if no inputs"
        />
      </FormField>
    </BaseNode>
  );
}
