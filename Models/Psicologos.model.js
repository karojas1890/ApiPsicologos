import { DataTypes } from "sequelize";
import { sequelize } from "../Data/database.js";

export const ProfesionalPsicologia = sequelize.define("profesionalpsicologia", {
  codigoprofesional: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true, 
  },
  nombre: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  apellido1: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  apellido2: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  estadoresponsabilidadeconomica: {
    type: DataTypes.SMALLINT,
    allowNull: false,
    validate: {
      isIn: [[0, 1]]
    }
  },
  estado: {
    type: DataTypes.SMALLINT,
    allowNull: false,
    validate: {
      isIn: [[1, 2, 3]] 
    }
  },
  habilitacionesevaluaciones: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  areatrabajo: {
    type: DataTypes.STRING(150),
    allowNull: true
  }
}, {
  tableName: "profesionalpsicologia",
  timestamps: false
});
