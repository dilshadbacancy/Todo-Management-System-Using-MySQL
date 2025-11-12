

export class UserQueryConstant {

    static readonly CREATE_USER = `INSERT INTO users (name, email, password)
    VALUES (?, ?, ?)`;

    static readonly GET_USER_BY_EMAIL = `SELECT * from users WHERE email = ? LIMIT 1`;

    static readonly GET_ALL_USERS = ` SELECT * from users`;
    static readonly GET_USER_BY_ID = `SELECT * FROM users WHERE id = ? LIMIT 1`;

    static readonly UPDATE_USER_BY_ID = `UPDATE users 
    SET name = ?, email = ?, updated_at = CURRENT_TIMESTAMP 
    WHERE id = ?;`;

    static readonly DELETE_USER_BY_ID = `DELETE FROM users WHERE id = ?`;
    static readonly DELETE_ALL_USER = `DELETE FROM users`;

    static readonly UPDATE_PASSWORD_BY_ID = `
    UPDATE users
    SET password = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?;
`;
}


export class TodosQueryConstant {
    static readonly CREATE_TODO = `
    INSERT INTO todos 
    (title, description, priority, created_by, assigned_from, assigned_to)
    VALUES (?, ?, ?, ?, ?, ?)
`;

    //     static readonly GET_ALL_TODOS = `
    //     SELECT * 
    //     FROM todos
    //    WHERE created_by = ? AND assigned_to = ?
    // `;


    static readonly GET_ALL_TODOS = `
    SELECT
    t.id,
    t.title,
    t.description,
    t.priority,
    t.is_completed,
    t.created_at,
    t.updated_at,

    c.id AS created_by_id,
    c.name AS created_by_name,
    c.email AS created_by_email,

    a.id AS assigned_to_id,
    a.name AS assigned_to_name,
    a.email AS assigned_to_email,

    f.id AS assigned_from_id,
    f.name AS assigned_from_name,
    f.email AS assigned_from_email

FROM todos t
LEFT JOIN users c ON t.created_by = c.id
LEFT JOIN users a ON t.assigned_to = a.id
LEFT JOIN users f ON t.assigned_from = f.id
 WHERE created_by = ? AND assigned_to = ?;
`
    //     static readonly GET_ALL_ASSIGNED_TODO = `
    //     SELECT * 
    //     FROM todos
    //    WHERE assigned_to = ?
    // `;

    static readonly GET_ALL_ASSIGNED_TODO = `SELECT 
    t.id,
    t.title,
    t.description,
    t.priority,
    t.is_completed,
    t.created_at,
    t.updated_at,
    
    c.id AS created_by_id,
    c.name AS created_by_name,
    c.email AS created_by_email,
    
    a.id AS assigned_to_id,
    a.name AS assigned_to_name,
    a.email AS assigned_to_email,
    
    f.id AS assigned_from_id,
    f.name AS assigned_from_name,
    f.email AS assigned_from_email

FROM todos t
LEFT JOIN users c ON t.created_by = c.id
LEFT JOIN users a ON t.assigned_to = a.id
LEFT JOIN users f ON t.assigned_from = f.id
WHERE t.assigned_to = ?;`


    static readonly GET_ALL_COMPLETED_TODO = `SELECT 
    t.id,
    t.title,
    t.description,
    t.priority,
    t.is_completed,
    t.created_at,
    t.updated_at,
    
    c.id AS created_by_id,
    c.name AS created_by_name,
    c.email AS created_by_email,
    
    a.id AS assigned_to_id,
    a.name AS assigned_to_name,
    a.email AS assigned_to_email,
    
    f.id AS assigned_from_id,
    f.name AS assigned_from_name,
    f.email AS assigned_from_email

FROM todos t
LEFT JOIN users c ON t.created_by = c.id
LEFT JOIN users a ON t.assigned_to = a.id
LEFT JOIN users f ON t.assigned_from = f.id
WHERE t.is_completed = ?;`


    static readonly ASSIGN_TODO = `
    UPDATE todos
    SET assigned_to = ?, assigned_from = ?
    WHERE id = ?
`;

    static readonly UPDATE_IS_COMPLETED = `
    UPDATE todos
    SET is_completed =? 
    WHERE id = ?`


    static readonly DELETE_TODO_BY_ID = `
    DELETE FROM
    todos
    WHERE id = ? ;
    `


    static readonly GET_TODO_BY_ID = `
    SELECT * FROM
    todos
    WHERE id = ? ;
    `

    static readonly UPDATE_TODO = `
    UPDATE todos
    SET title = ?, description = ?, priority = ?
    WHERE id = ? ;
    `

}


