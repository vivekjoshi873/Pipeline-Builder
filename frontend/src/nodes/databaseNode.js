import { BaseNode, FormField, FormInput, FormSelect, createInput, createOutput } from './BaseNode';

export const DatabaseNode = ({ id, data }) => {
  const onDataChange = data?.onDataChange;
  
  const handleQueryChange = (e) => {
    onDataChange?.(id, 'query', e.target.value);
  };

  const handleDatabaseChange = (e) => {
    onDataChange?.(id, 'database', e.target.value);
  };

  const handleTableChange = (e) => {
    onDataChange?.(id, 'table', e.target.value);
  };

  const inputs = [
    createInput('connection', { 
      title: 'Connection String',
      color: '#3b82f6',
      top: '20%'
    }),
    createInput('params', { 
      title: 'Query Parameters',
      color: '#8b5cf6',
      top: '80%'
    })
  ];

  const outputs = [
    createOutput('data', { 
      title: 'Query Results',
      color: '#10b981'
    }),
    createOutput('metadata', { 
      title: 'Query Metadata',
      color: '#6b7280',
      top: '70%'
    })
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      nodeType="database"
      title="Database"
      inputs={inputs}
      outputs={outputs}
      defaultData={{
        database: 'postgresql',
        table: '',
        query: 'SELECT * FROM'
      }}
      onDataChange={onDataChange}
    >
      <FormField label="Database Type">
        <FormSelect
          value={data?.database || 'postgresql'}
          onChange={handleDatabaseChange}
          options={[
            { value: 'postgresql', label: 'PostgreSQL' },
            { value: 'mysql', label: 'MySQL' },
            { value: 'mongodb', label: 'MongoDB' },
            { value: 'sqlite', label: 'SQLite' }
          ]}
        />
      </FormField>
      
      <FormField label="Table Name">
        <FormInput
          value={data?.table || ''}
          onChange={handleTableChange}
          placeholder="Enter table name"
        />
      </FormField>
      
      <FormField label="SQL Query">
        <FormInput
          value={data?.query || 'SELECT * FROM'}
          onChange={handleQueryChange}
          placeholder="Enter SQL query"
        />
      </FormField>
    </BaseNode>
  );
}
