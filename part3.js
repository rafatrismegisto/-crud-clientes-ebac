// Definição de Classes (POO)

export class Client {
  constructor(name, email, id = null) {
    this.name = name;
    this.email = email;
    this.id = id;
  }
}

export class ClientService {
  constructor(apiBase) {
    this.apiBase = apiBase;
  }

  async getAll() {
    const res = await fetch(this.apiBase);
    if (!res.ok) throw new Error("Erro ao buscar clientes");
    return res.json();
  }

  async create(client) {
    const res = await fetch(this.apiBase, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(client),
    });
    if (!res.ok) throw new Error("Erro ao criar cliente");
    return res.json();
  }

  async delete(id) {
    const res = await fetch(`${this.apiBase}/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Erro ao excluir cliente");
    return true;
  }
}
