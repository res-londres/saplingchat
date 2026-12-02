const pick = (list) => list[Math.floor(Math.random() * list.length)];

export function createUser(defaultUsernames) {
  const uuid = crypto.randomUUID();
  return {
    uuid: uuid,
    id: null,
    username: pick(defaultUsernames),
  }
}

export function createMessage(row) {
  const date = new Date(row.created_at);
  return {
    id: row.id,
    sender_uuid: row.sender_uuid,
    sender_id: row.sender_id,
    sender: row.sender,
    content: row.content,
    created_at: row.created_at,
  };
}