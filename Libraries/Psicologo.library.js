import {ProfesionalPsicologia } from "../Models/Psicologos.model.js";


export async function obtenerPsicologoPorCodigo(codigo) {
  const psicologo = await ProfesionalPsicologia.findByPk(codigo);
  return psicologo ? psicologo.toJSON() : null;
}


export async function buscarPorNombre(nombre) {
  const psicologo = await ProfesionalPsicologia.findAll({
    where: { nombre }
  });
  return psicologo.map(p => p.toJSON());
}
