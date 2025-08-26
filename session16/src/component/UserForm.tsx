import React, { useState } from 'react';

type FormState = {
  name: string;
  email: string;
  age: string;
  error: string;
  submitted: boolean;
};

const UserForm = () => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    age: '',
    error: '',
    submitted: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.age) {
      setForm(prev => ({ ...prev, error: 'Vui lòng điền đầy đủ thông tin.' }));
      return;
    }

    setForm(prev => ({
      ...prev,
      error: '',
      submitted: true,
    }));
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Tên"
        value={form.name}
        onChange={handleChange}
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
      />
      <input
        type="text"
        name="age"
        placeholder="Tuổi"
        value={form.age}
        onChange={handleChange}
      />
      <button type="submit">Gửi</button>

      {form.error && <p style={{ color: 'red' }}>{form.error}</p>}
      {form.submitted && <p>Form đã được gửi thành công</p>}
    </form>
  );
};

export default UserForm;