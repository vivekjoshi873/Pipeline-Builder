

import { BaseNode, FormField, FormInput, FormSelect, createInput, createOutput } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  const onDataChange = data?.onDataChange;
  
  const handleModelChange = (e) => {
    onDataChange?.(id, 'model', e.target.value);
  };

  const handleTemperatureChange = (e) => {
    onDataChange?.(id, 'temperature', parseFloat(e.target.value));
  };

  const inputs = [
    createInput('system', { 
      title: 'System Prompt',
      color: '#8b5cf6',
      top: '25%'
    }),
    createInput('prompt', { 
      title: 'User Prompt',
      color: '#3b82f6',
      top: '75%'
    })
  ];

  const outputs = [
    createOutput('response', { 
      title: 'LLM Response',
      color: '#10b981'
    })
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      nodeType="llm"
      title="LLM"
      inputs={inputs}
      outputs={outputs}
      defaultData={{
        model: 'gpt-3.5-turbo',
        temperature: 0.7
      }}
      onDataChange={onDataChange}
    >
      <FormField label="Model">
        <FormSelect
          value={data?.model || 'gpt-3.5-turbo'}
          onChange={handleModelChange}
          options={[
            { value: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo' },
            { value: 'gpt-4', label: 'GPT-4' },
            { value: 'claude-3', label: 'Claude-3' },
            { value: 'llama-2', label: 'Llama-2' }
          ]}
        />
      </FormField>
      
      <FormField label="Temperature">
        <FormInput
          type="number"
          value={data?.temperature || 0.7}
          onChange={handleTemperatureChange}
          placeholder="0.0 - 1.0"
          min="0"
          max="1"
          step="0.1"
        />
      </FormField>
    </BaseNode>
  );
}
