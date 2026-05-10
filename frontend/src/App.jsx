import React, { useState, useEffect } from 'react';
import { Table, Input, Button, Tag, Space, Modal, Form, Select, message, Popconfirm, Card } from 'antd';
import { CheckCircleOutlined, DeleteOutlined, PlusOutlined, EditOutlined } from '@ant-design/icons';
import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

const App = () => {
  const [todos, setTodos] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);
  const [form] = Form.useForm();
  
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 });
  const [searchText, setSearchText] = useState('');

  const fetchTodos = async (page = 1, search = '') => {
    setLoading(true);
    try {
      const { data } = await axios.get(`${API_URL}/todos?page=${page}&limit=10&search=${search}`);
      setTodos(data.data);
      setPagination({ ...pagination, current: data.pagination.current_page, total: data.pagination.total });
    } catch (error) { message.error('Gagal mengambil data todo!'); }
    setLoading(false);
  };

  const fetchCategories = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/categories`);
      setCategories(data);
    } catch (error) { console.error('Gagal mengambil kategori'); }
  };

  useEffect(() => { fetchTodos(); fetchCategories(); }, []);

  const handleTableChange = (newPagination) => fetchTodos(newPagination.current, searchText);
  const onSearch = (value) => { setSearchText(value); fetchTodos(1, value); };

  const openAddModal = () => { setEditingTodo(null); form.resetFields(); setIsModalOpen(true); };
  const openEditModal = (record) => {
    setEditingTodo(record);
    form.setFieldsValue({ title: record.title, description: record.description, category_id: record.category_id });
    setIsModalOpen(true);
  };

  const handleSubmit = async (values) => {
    try {
      if (editingTodo) {
        await axios.put(`${API_URL}/todos/${editingTodo.id}`, values);
        message.success('Todo diupdate!');
      } else {
        await axios.post(`${API_URL}/todos`, values);
        message.success('Todo ditambahkan!');
      }
      setIsModalOpen(false);
      form.resetFields();
      fetchTodos(pagination.current, searchText);
    } catch (error) { message.error('Gagal menyimpan todo'); }
  };

  const handleToggleComplete = async (id) => {
    try {
      await axios.patch(`${API_URL}/todos/${id}/complete`);
      message.success('Status diupdate!');
      fetchTodos(pagination.current, searchText);
    } catch (error) { message.error('Gagal update status'); }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/todos/${id}`);
      message.success('Todo dihapus!');
      fetchTodos(pagination.current, searchText);
    } catch (error) { message.error('Gagal hapus todo'); }
  };

  const columns = [
    { title: 'Title', dataIndex: 'title', key: 'title', render: (text, record) => (<span style={{ textDecoration: record.completed ? 'line-through' : 'none' }}>{text}</span>) },
    { title: 'Description', dataIndex: 'description', key: 'description' },
    { title: 'Category', dataIndex: 'category', key: 'category', render: (cat) => cat ? <Tag color={cat.color}>{cat.name}</Tag> : '-' },
    { title: 'Status', key: 'completed', render: (_, record) => (<Tag color={record.completed ? 'green' : 'orange'}>{record.completed ? 'Completed' : 'Pending'}</Tag>) },
    {
      title: 'Action', key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <Button type={record.completed ? "default" : "primary"} icon={<CheckCircleOutlined />} onClick={() => handleToggleComplete(record.id)} size="small">
            {record.completed ? 'Undo' : 'Done'}
          </Button>
          <Button icon={<EditOutlined />} onClick={() => openEditModal(record)} size="small" />
          <Popconfirm title="Hapus todo ini?" onConfirm={() => handleDelete(record.id)}>
            <Button danger icon={<DeleteOutlined />} size="small" />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: '30px', maxWidth: '1200px', margin: '0 auto', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      <Card title={<h2>📝 Industrix Task Manager</h2>} bordered={false} style={{ borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        <Space style={{ marginBottom: 20, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <Input.Search placeholder="Search todo by title..." onSearch={onSearch} enterButton allowClear style={{ width: 350 }} />
          <Button type="primary" icon={<PlusOutlined />} onClick={openAddModal} size="large">Add New Task</Button>
        </Space>
        <Table columns={columns} dataSource={todos} rowKey="id" pagination={pagination} loading={loading} onChange={handleTableChange} scroll={{ x: 800 }} />
        <Modal title={editingTodo ? "Edit Todo" : "Create New Todo"} open={isModalOpen} onCancel={() => setIsModalOpen(false)} footer={null} destroyOnClose>
          <Form form={form} layout="vertical" onFinish={handleSubmit}>
            <Form.Item name="title" label="Title" rules={[{ required: true, message: 'Judul wajib diisi!' }]}><Input /></Form.Item>
            <Form.Item name="description" label="Description"><Input.TextArea rows={3} /></Form.Item>
            <Form.Item name="category_id" label="Category"><Select allowClear options={categories.map(cat => ({ value: cat.id, label: cat.name }))} /></Form.Item>
            <Form.Item style={{ marginTop: 24, marginBottom: 0, textAlign: 'right' }}>
              <Space>
                <Button onClick={() => setIsModalOpen(false)}>Cancel</Button>
                <Button type="primary" htmlType="submit">{editingTodo ? 'Update' : 'Save'}</Button>
              </Space>
            </Form.Item>
          </Form>
        </Modal>
      </Card>
    </div>
  );
};

export default App;