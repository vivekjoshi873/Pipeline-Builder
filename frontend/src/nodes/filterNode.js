import { BaseNode, FormField, FormInput, FormSelect, createInput, createOutput } from './BaseNode';

export const FilterNode = ({ id, data }) => {
  const onDataChange = data?.onDataChange;
  
  const handleConditionChange = (e) => {
    onDataChange?.(id, 'condition', e.target.value);
  };

  const handleFieldChange = (e) => {
    onDataChange?.(id, 'field', e.target.value);
  };

  const handleValueChange = (e) => {
    onDataChange?.(id, 'filterValue', e.target.value);
  };

  const inputs = [
    createInput('data', { 
      title: 'Input Data',
      color: '#3b82f6'
    })
  ];

  const outputs = [
    createOutput('filtered', { 
      title: 'Filtered Data',
      color: '#10b981'
    }),
    createOutput('rejected', { 
      title: 'Rejected Data',
      color: '#ef4444',
      top: '70%'
    })
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      nodeType="filter"
      title="Data Filter"
      inputs={inputs}
      outputs={outputs}
      defaultData={{
        condition: 'equals',
        field: 'status',
        filterValue: 'active'
      }}
      onDataChange={onDataChange}
    >
      <FormField label="Field to Filter">
        <FormInput
          value={data?.field || 'status'}
          onChange={handleFieldChange}
          placeholder="Enter field name"
        />
      </FormField>
      
      <FormField label="Condition">
        <FormSelect
          value={data?.condition || 'equals'}
          onChange={handleConditionChange}
          options={[
            { value: 'equals', label: 'Equals (=)' },
            { value: 'not_equals', label: 'Not Equals (≠)' },
            { value: 'contains', label: 'Contains' },
            { value: 'not_contains', label: 'Not Contains' },
            { value: 'greater_than', label: 'Greater Than (>)' },
            { value: 'less_than', label: 'Less Than (<)' },
            { value: 'regex', label: 'Regex Match' }
          ]}
        />
      </FormField>
      
      <FormField label="Filter Value">
        <FormInput
          value={data?.filterValue || 'active'}
          onChange={handleValueChange}
          placeholder="Enter filter value"
        />
      </FormField>
    </BaseNode>
  );
}
