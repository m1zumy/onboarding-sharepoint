type Perfil = "rh" | "analista" | "gestor";
type Acao = "ler" | "ver-cpf";

type Usuario = {
  login: string;
  perfil: Perfil;
  clientes: string[];
};

const usuarios: Usuario[] = [
  { login: "rh.a", perfil: "rh", clientes: ["empresa-a"] },
  { login: "rh.b", perfil: "rh", clientes: ["empresa-b"] },
  { login: "analista", perfil: "analista", clientes: ["empresa-a", "empresa-b"] },
  { login: "gestor.a", perfil: "gestor", clientes: ["empresa-a"] },
];

const permissoes: Record<Perfil, Acao[]> = {
  rh: ["ler", "ver-cpf"],
  analista: ["ler", "ver-cpf"],
  gestor: ["ler"],
};

export const buscarUsuario = (login: string) => {
  return usuarios.find((u) => u.login === login);
};

export const pode = (usuario: Usuario, acao: Acao, cliente: string) => {
  if (!usuario.clientes.includes(cliente)) return false;
  return permissoes[usuario.perfil].includes(acao);
};