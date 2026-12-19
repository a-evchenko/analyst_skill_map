import type { Skill } from "../types/skills";

export const skills: Skill[] = [
  {
    id: "analytics-skills",
    name: "Analytics Skills",
    category: "analytics skills",
    levels: ["junior", "middle", "senior", "staff"],
    interview: ["mandatory"],
    dependencies: [],
    description: "Карта навыков аналитика",
    treeLevel: 0,
    order: 0
  },

  {
  id: "sql",
  name: "SQL",
  category: "sql",
  levels: ["junior", "middle", "senior", "staff"],
  interview: ["mandatory"],
  dependencies: [],
  description: "Работа с реляционными базами данных",
  parentId: "analytics-skills",
  treeLevel: 1,
  order: 1
  },

  {
  id: "python",
  name: "Python",
  category: "python",
  levels: ["junior", "middle", "senior", "staff"],
  interview: ["mandatory"],
  dependencies: [],
  description: "Программирование и анализ данных на Python",
  parentId: "analytics-skills",
  treeLevel: 1,
  order: 2
  },

  {
  id: "bi",
  name: "BI",
  category: "bi",
  levels: ["junior", "middle", "senior", "staff"],
  interview: ["mandatory"],
  dependencies: [],
  description: "Визуализация и аналитические дашборды",
  parentId: "analytics-skills",
  treeLevel: 1,
  order: 3
  },

  {
  id: "excel",
  name: "Excel",
  category: "excel",
  levels: ["junior", "middle", "senior"],
  interview: ["mandatory"],
  dependencies: [],
  description: "Табличный анализ и работа с данными",
  parentId: "analytics-skills",
  treeLevel: 1,
  order: 4
  },

  {
  id: "statistics",
  name: "Статистика",
  category: "statistics",
  levels: ["junior", "middle", "senior", "staff"],
  interview: ["mandatory"],
  dependencies: [],
  description: "Статистические методы анализа данных",
  parentId: "analytics-skills",
  treeLevel: 1,
  order: 5
  },

  {
  id: "analytics-methods",
  name: "Методы анализа",
  category: "analytics_methods",
  levels: ["junior", "middle", "senior", "staff"],
  interview: ["mandatory"],
  dependencies: [],
  description: "Подходы и методологии аналитики",
  parentId: "analytics-skills",
  treeLevel: 1,
  order: 6
  },

  {
  id: "data-platform",
  name: "Data Platform",
  category: "data_platform",
  levels: ["middle", "senior", "staff"],
  interview: ["recommended"],
  dependencies: [],
  description: "Хранилища данных, пайплайны и инфраструктура",
  parentId: "analytics-skills",
  treeLevel: 1,
  order: 7
  },

  {
  id: "ml",
  name: "Machine Learning",
  category: "ml",
  levels: ["middle", "senior", "staff"],
  interview: ["recommended"],
  dependencies: [],
  description: "Машинное обучение и модели",
  parentId: "analytics-skills",
  treeLevel: 1,
  order: 8
  },

  {
  id: "domain-expertise",
  name: "Доменная область",
  category: "domain_expertise",
  levels: ["junior", "middle", "senior", "staff"],
  interview: ["mandatory"],
  dependencies: [],
  description: "Знание предметной области бизнеса",
  parentId: "analytics-skills",
  treeLevel: 1,
  order: 9
  },

  {
  id: "soft-skills",
  name: "Soft Skills",
  category: "soft_skills",
  levels: ["junior", "middle", "senior", "staff"],
  interview: ["mandatory"],
  dependencies: [],
  description: "Коммуникация, презентация и работа с командами",
  parentId: "analytics-skills",
  treeLevel: 1,
  order: 10
  },

  {
  id: "sql-dql",
  name: "DQL",
  category: "sql",
  levels: ["junior", "middle", "senior", "staff"],
  interview: ["mandatory"],
  dependencies: [],
  description: "Data Query Language — запросы для получения данных",
  parentId: "sql",
  treeLevel: 2,
  order: 1
  },

  {
  id: "sql-ddl",
  name: "DDL",
  category: "sql",
  levels: ["middle", "senior", "staff"],
  interview: ["recommended"],
  dependencies: [],
  description: "Data Definition Language — создание и изменение структуры данных",
  parentId: "sql",
  treeLevel: 2,
  order: 2
  },

   {
  id: "sql-dml",
  name: "DML",
  category: "sql",
  levels: ["junior", "middle", "senior"],
  interview: ["mandatory"],
  dependencies: [],
  description: "Data Manipulation Language — добавление и изменение данных",
  parentId: "sql",
  treeLevel: 2,
  order: 3
  },

  {
  id: "sql-dcl",
  name: "DCL",
  category: "sql",
  levels: ["senior", "staff"],
  interview: ["recommended"],
  dependencies: [],
  description: "Data Control Language — управление доступами",
  parentId: "sql",
  treeLevel: 2,
  order: 4
  },

  {
  id: "sql-tcl",
  name: "TCL",
  category: "sql",
  levels: ["middle", "senior", "staff"],
  interview: ["recommended"],
  dependencies: [],
  description: "Transaction Control Language — управление транзакциями",
  parentId: "sql",
  treeLevel: 2,
  order: 5
  },




  {
  id: "sql-select",
  name: "SELECT",
  category: "sql",
  levels: ["junior", "middle", "senior"],
  interview: ["mandatory"],
  dependencies: [],
  description: "Выбор колонок и выражений из данных",
  parentId: "sql-dql",
  treeLevel: 3,
  order: 1
  },

  {
  id: "sql-from",
  name: "FROM",
  category: "sql",
  levels: ["junior", "middle"],
  interview: ["mandatory"],
  dependencies: [],
  description: "Определение источника данных и таблиц",
  parentId: "sql-dql",
  treeLevel: 3,
  order: 2
  }, 

  {
  id: "sql-where",
  name: "WHERE",
  category: "sql",
  levels: ["junior", "middle"],
  interview: ["mandatory"],
  dependencies: [],
  description: "Фильтрация строк по условиям",
  parentId: "sql-dql",
  treeLevel: 3,
  order: 3
  },

  {
  id: "sql-join",
  name: "JOIN",
  category: "sql",
  levels: ["junior", "middle", "senior"],
  interview: ["mandatory"],
  dependencies: [],
  description: "Объединение данных из нескольких таблиц",
  parentId: "sql-dql",
  treeLevel: 3,
  order: 4
 },

  {
  id: "sql-group-by",
  name: "GROUP BY",
  category: "sql",
  levels: ["junior", "middle"],
  interview: ["mandatory"],
  dependencies: [],
  description: "Группировка данных и расчет агрегатов",
  parentId: "sql-dql",
  treeLevel: 3,
  order: 5
  },

  {
  id: "sql-having",
  name: "HAVING",
  category: "sql",
  levels: ["middle", "senior"],
  interview: ["recommended"],
  dependencies: [],
  description: "Фильтрация результатов после агрегации",
  parentId: "sql-dql",
  treeLevel: 3,
  order: 6
  },

  {
  id: "sql-order-by",
  name: "ORDER BY",
  category: "sql",
  levels: ["junior", "middle"],
  interview: ["recommended"],
  dependencies: [],
  description: "Сортировка результатов запроса",
  parentId: "sql-dql",
  treeLevel: 3,
  order: 7
  },

  {
  id: "sql-limit",
  name: "LIMIT / OFFSET",
  category: "sql",
  levels: ["junior", "middle"],
  interview: ["recommended"],
  dependencies: [],
  description: "Ограничение количества строк результата",
  parentId: "sql-dql",
  treeLevel: 3,
  order: 8
  },

  {
  id: "sql-window-functions",
  name: "Window Functions",
  category: "sql",
  levels: ["middle", "senior", "staff"],
  interview: ["mandatory"],
  dependencies: [],
  description: "Аналитические функции для работы с наборами данных",
  parentId: "sql-dql",
  treeLevel: 3,
  order: 9
  },

   {
  id: "sql-ddl-create",
  name: "CREATE",
  category: "sql",
  levels: ["junior", "middle"],
  interview: ["recommended"],
  dependencies: [],
  description: "Создание таблиц, представлений, схем и других объектов",
  parentId: "sql-ddl",
  treeLevel: 3,
  order: 1
  },

  {
  id: "sql-ddl-alter",
  name: "ALTER",
  category: "sql",
  levels: ["middle", "senior"],
  interview: ["recommended"],
  dependencies: [],
  description: "Изменение структуры существующих объектов базы данных",
  parentId: "sql-ddl",
  treeLevel: 3,
  order: 2
  },

  {
  id: "sql-ddl-drop",
  name: "DROP",
  category: "sql",
  levels: ["middle", "senior"],
  interview: ["recommended"],
  dependencies: [],
  description: "Удаление объектов базы данных",
  parentId: "sql-ddl",
  treeLevel: 3,
  order: 3
  },

  {
  id: "sql-ddl-truncate",
  name: "TRUNCATE",
  category: "sql",
  levels: ["middle"],
  interview: ["recommended"],
  dependencies: [],
  description: "Быстрая очистка данных из таблицы",
  parentId: "sql-ddl",
  treeLevel: 3,
  order: 4
  },

  {
  id: "sql-ddl-constraints",
  name: "Constraints",
  category: "sql",
  levels: ["middle", "senior"],
  interview: ["mandatory"],
  dependencies: [],
  description: "Ограничения: PRIMARY KEY, FOREIGN KEY, UNIQUE, CHECK",
  parentId: "sql-ddl",
  treeLevel: 3,
  order: 5
  },

  {
  id: "sql-ddl-data-types",
  name: "Data Types",
  category: "sql",
  levels: ["junior", "middle"],
  interview: ["mandatory"],
  dependencies: [],
  description: "Типы данных и особенности хранения информации",
  parentId: "sql-ddl",
  treeLevel: 3,
  order: 6
  },





];