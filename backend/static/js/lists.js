
/**
 * Cria uma lista no backend.
 */
async function createList(data) {
    if (!data.name?.trim() || !data.category?.trim()) {
        throw new Error("Informe o nome e a categoria da lista.");
    }

    return await createListInAPI({
        name: data.name.trim(),
        description: data.description?.trim() || "",
        category: data.category.trim(),
        color: data.color,
        icon: data.icon
    });
}

/**
 * Atualiza uma lista existente no backend.
 */
async function updateList(listId, changes) {
    if (!listId) {
        throw new Error("Identificador da lista não informado.");
    }

    const data = {
        ...changes,
        name: changes.name?.trim(),
        description: changes.description?.trim() || "",
        category: changes.category?.trim()
    };

    return await updateListInAPI(listId, data);
}

/**
 * Exclui uma lista no backend.
 */
async function deleteList(listId) {
    if (!listId) {
        throw new Error("Identificador da lista não informado.");
    }

    return await deleteListInAPI(listId);
}

/**
 * Consulta uma lista pelo ID no cache carregado da API.
 */
function getListById(listId) {
    return getLists().find(
        list => String(list.id) === String(listId)
    ) || null;
}

/**
 * Compartilhamento por código ainda não implementado no backend.
 */
function getListByCode(code) {
    return null;
}

/**
 * Gestão de membros será integrada em uma etapa posterior.
 * Não criar membros fictícios no frontend.
 */
function addMember(listId, name) {
    return false;
}

function removeMember(listId, memberId) {
    return false;
}
