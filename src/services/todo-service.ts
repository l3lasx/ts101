import { Todo, TodoStatus } from '../models/todo';

class TodoService {
    // เก็บข้อมูล todos และ id ถัดไป
    private todos: Todo[] = [];
    private nextId: number = 1;

    // เพิ่ม todo ใหม่
    addTodo(title: string, description: string): Todo{
        const todo: Todo = {
            id: this.nextId,
            title,
            description,
            completed: false,
            createdAt: new Date(),
            updatedAt: new Date(),
        }
        this.todos.push(todo);
        this.nextId++;
        return todo;
    }

    // ลบ todo ตาม id
    deleteTodo(id: number): boolean{
        const index = this.todos.findIndex(todo => todo.id === id);
        if (index !== -1) {
            this.todos.splice(index, 1);
            return true;
        }
        return false;
    }

    // อัปเดต todo ตาม id
    updateTodo(id: number, updates: Partial<Todo>): Todo | null{
        const todo = this.todos.find(todo => todo.id === id);
        if (todo) {
            if (updates.title !== undefined) todo.title = updates.title;
            if (updates.description !== undefined) todo.description = updates.description;
            if (updates.completed !== undefined) todo.completed = updates.completed;
            todo.updatedAt = new Date();
            return todo;
        }
        return null;
    }

    // สลับสถานะ completed ของ todo
    toggleComplete(id: number): Todo | null{
        const todo = this.todos.find(todo => todo.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            todo.updatedAt = new Date();
            return todo;
        }
        return null;
    }

    // ดึงข้อมูล todo ทั้งหมด
    getAllTodo(): Todo[]{
        return [...this.todos];
    }

    // กรอง todo ตามสถานะ
    filterTodo(status: TodoStatus): Todo[]{
        if (status === 'all') {
            return [...this.todos];
        } else if (status === 'completed') {
            return this.todos.filter(todo => todo.completed);
        } else if (status === 'pending') {
            return this.todos.filter(todo => !todo.completed);
        }
        return [];
     }

}

export default TodoService;