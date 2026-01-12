const base_url = 'http://localhost:1433/'


export const registerRoute = {
    url : 'register',
    method: 'post'
}

export const loginRoute = {
    url : 'login',
    method: 'post'
}

export const addTask={
    url:'/addtask',
    method:'post'
}
export const getTask={
    url:'/listTask',
    method:'get'
}

export const updateTask={
    url:'/updatetask',
    method:'put'
}
export const deleteTask={
    url:`delete`,
    method:'put'
}

export const logoutUser={
    url:'logout',
    method:'post'
}
export const searchBar={
    url:'search',
    method:'get'
}