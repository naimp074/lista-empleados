import { useState } from "react";

// 🔴 EmpleadoAvatar
function EmpleadoAvatar({ pic }) {
  return (
    <img
      src={pic}
      alt="Avatar"
      className="rounded-circle me-3"
      style={{ width: "60px", height: "60px", objectFit: "cover" }}
    />
  );
}

// 🟢 EmpleadoRow
function EmpleadoRow({ id, fullName, title, department, pic, cambiarFoto }) {
  return (
    <div className="d-flex align-items-center border-bottom p-3">
      <EmpleadoAvatar pic={pic} />
      <div className="flex-grow-1">
        <h6 className="mb-0">{fullName}</h6>
        <small className="text-muted">{title}</small>
        <div>
          <span className="badge bg-primary">{department}</span>
        </div>
      </div>
      {/* Botón para cambiar foto */}
      <button
        className="btn btn-sm btn-outline-secondary"
        onClick={() => {
          const nuevaFoto = prompt("👉 Ingresa la URL de la nueva foto:");
          if (nuevaFoto) cambiarFoto(id, nuevaFoto);
        }}
      >
        Cambiar Foto
      </button>
    </div>
  );
}

// 🔵 EmpleadoList
function EmpleadoList({ empleados, cambiarFoto }) {
  return (
    <div className="card shadow-sm">
      {empleados.map((emp) => (
        <EmpleadoRow key={emp.id} {...emp} cambiarFoto={cambiarFoto} />
      ))}
    </div>
  );
}

// 🚀 App principal
function App() {
  const [empleados, setEmpleados] = useState([
    {
      id: 1,
      fullName: "Laya Dueñas",
      title: "CEO",
      department: "Business",
      pic: "https://via.placeholder.com/60",
    },
    {
      id: 2,
      fullName: "Astryd Vallés",
      title: "CMO",
      department: "Marketing",
      pic: "https://via.placeholder.com/60",
    },
  ]);

  // 🔹 Cambiar foto de un empleado
  const cambiarFoto = (id, nuevaFoto) => {
    setEmpleados((prev) =>
      prev.map((emp) => (emp.id === id ? { ...emp, pic: nuevaFoto } : emp))
    );
  };

  // 🔹 Agregar empleado nuevo
  const agregarEmpleado = (e) => {
    e.preventDefault();
    const form = e.target;
    const nuevoEmpleado = {
      id: Date.now(),
      fullName: form.nombre.value,
      title: form.cargo.value,
      department: form.departamento.value,
      pic: form.foto.value || "https://via.placeholder.com/60",
    };
    setEmpleados([...empleados, nuevoEmpleado]);
    form.reset();
  };

  return (
    <div className="container py-4">
      <h2 className="mb-4">Lista de Empleados</h2>

      {/* 📌 Formulario para agregar */}
      <form
        className="card p-3 mb-4 shadow-sm"
        onSubmit={agregarEmpleado}
      >
        <h5>Agregar Empleado</h5>
        <div className="row g-2">
          <div className="col-md-3">
            <input name="nombre" className="form-control" placeholder="Nombre completo" required />
          </div>
          <div className="col-md-3">
            <input name="cargo" className="form-control" placeholder="Cargo" required />
          </div>
          <div className="col-md-3">
            <input name="departamento" className="form-control" placeholder="Departamento" required />
          </div>
          <div className="col-md-3">
            <input name="foto" className="form-control" placeholder="URL de la foto (opcional)" />
          </div>
        </div>
        <button className="btn btn-primary mt-3" type="submit">
          Agregar
        </button>
      </form>

      {/* 📌 Lista de empleados */}
      <EmpleadoList empleados={empleados} cambiarFoto={cambiarFoto} />
    </div>
  );
}

export default App;
