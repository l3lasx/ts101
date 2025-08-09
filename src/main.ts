import * as readline from 'readline';
import TodoService from './services/todo-service';
import { Todo, TodoStatus } from './models/todo';

const todoService = new TodoService();
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// ฟังก์ชันแสดงเมนู
function showMenu(): void {
    console.log('\n=== Todo List App ===');
    console.log('1. Add Todo');
    console.log('2. Delete Todo');
    console.log('3. Update Todo');
    console.log('4. Toggle Complete');
    console.log('5. Get All Todo');
    console.log('6. Filter Todo');
    console.log('7. Exit');
    console.log('=====================');
}

// ฟังก์ชันแสดงรายการ Todo
function displayTodos(todos: Todo[]): void {
    if (todos.length === 0) {
        console.log('ไม่มี Todo ในรายการ');
        return;
    }
    
    console.log('\n--- รายการ Todo ---');
    todos.forEach((todo) => {
        const status = todo.completed ? '✅' : '❌';
        console.log(`${todo.id}. ${status} ${todo.title} - ${todo.description}`);
    });
    console.log('-------------------');
}

// ฟังก์ชันสำหรับเพิ่ม Todo
function addTodo(): void {
    rl.question('กรุณาใส่ชื่อ Todo: ', (title: string) => {
        rl.question('กรุณาใส่รายละเอียด: ', (description: string) => {
            const newTodo = todoService.addTodo(title, description);
            console.log(`✅ เพิ่ม Todo สำเร็จ: ${newTodo.title}`);
            promptUser();
        });
    });
}

// ฟังก์ชันสำหรับลบ Todo
function deleteTodo(): void {
    displayTodos(todoService.getAllTodo());
    rl.question('กรุณาใส่ ID ของ Todo ที่ต้องการลบ: ', (input: string) => {
        const id = parseInt(input);
        if (isNaN(id)) {
            console.log('❌ กรุณาใส่ตัวเลขที่ถูกต้อง');
            promptUser();
            return;
        }
        
        const success = todoService.deleteTodo(id);
        if (success) {
            console.log(`✅ ลบ Todo ID ${id} สำเร็จ`);
        } else {
            console.log(`❌ ไม่พบ Todo ID ${id}`);
        }
        promptUser();
    });
}

// ฟังก์ชันสำหรับอัปเดต Todo
function updateTodo(): void {
    displayTodos(todoService.getAllTodo());
    rl.question('กรุณาใส่ ID ของ Todo ที่ต้องการแก้ไข: ', (input: string) => {
        const id = parseInt(input);
        if (isNaN(id)) {
            console.log('❌ กรุณาใส่ตัวเลขที่ถูกต้อง');
            promptUser();
            return;
        }
        
        rl.question('กรุณาใส่ชื่อใหม่ (หรือกด Enter เพื่อข้าม): ', (title: string) => {
            rl.question('กรุณาใส่รายละเอียดใหม่ (หรือกด Enter เพื่อข้าม): ', (description: string) => {
                const updates: Partial<Todo> = {};
                if (title.trim()) updates.title = title;
                if (description.trim()) updates.description = description;
                
                const success = todoService.updateTodo(id, updates);
                if (success) {
                    console.log(`✅ อัปเดต Todo ID ${id} สำเร็จ`);
                } else {
                    console.log(`❌ ไม่พบ Todo ID ${id}`);
                }
                promptUser();
            });
        });
    });
}

// ฟังก์ชันสำหรับสลับสถานะ Complete
function toggleComplete(): void {
    displayTodos(todoService.getAllTodo());
    rl.question('กรุณาใส่ ID ของ Todo ที่ต้องการสลับสถานะ: ', (input: string) => {
        const id = parseInt(input);
        if (isNaN(id)) {
            console.log('❌ กรุณาใส่ตัวเลขที่ถูกต้อง');
            promptUser();
            return;
        }
        
        const success = todoService.toggleComplete(id);
        if (success) {
            console.log(`✅ สลับสถานะ Todo ID ${id} สำเร็จ`);
        } else {
            console.log(`❌ ไม่พบ Todo ID ${id}`);
        }
        promptUser();
    });
}

// ฟังก์ชันสำหรับกรอง Todo
function filterTodo(): void {
    console.log('\nเลือกสถานะที่ต้องการกรอง:');
    console.log('1. ยังไม่เสร็จ (pending)');
    console.log('2. เสร็จแล้ว (completed)');
    
    rl.question('กรุณาเลือก (1 หรือ 2): ', (input: string) => {
        let status: TodoStatus;
        if (input === '1') {
            status = 'pending';
        } else if (input === '2') {
            status = 'completed';
        } else {
            console.log('❌ กรุณาเลือก 1 หรือ 2');
            promptUser();
            return;
        }
        
        const filteredTodos = todoService.filterTodo(status);
        console.log(`\n--- Todo ที่มีสถานะ ${status} ---`);
        displayTodos(filteredTodos);
        promptUser();
    });
}

// ฟังก์ชันสำหรับรับ input จากผู้ใช้
function promptUser(): void {
    showMenu();
    rl.question('\nกรุณาเลือกตัวเลือก (1-7): ', (input: string) => {
        switch (input.trim()) {
            case '1':
                addTodo();
                break;
            case '2':
                deleteTodo();
                break;
            case '3':
                updateTodo();
                break;
            case '4':
                toggleComplete();
                break;
            case '5':
                displayTodos(todoService.getAllTodo());
                promptUser();
                break;
            case '6':
                filterTodo();
                break;
            case '7':
                console.log('\n👋 ขอบคุณที่ใช้งาน Todo List App!');
                rl.close();
                break;
            default:
                console.log('❌ กรุณาเลือกตัวเลือกที่ถูกต้อง (1-7)');
                promptUser();
                break;
        }
    });
}

// ฟังก์ชันหลักของแอป
function main(): void {
    console.log('🎉 ยินดีต้อนรับสู่ Todo List App!');
    
    // เพิ่ม Todo ตัวอย่าง
    todoService.addTodo('เรียน TypeScript', 'ฝึกฝน TypeScript พื้นฐาน');
    todoService.addTodo('ทำโปรเจกต์', 'สร้าง Todo List App');
    
    console.log('\n📝 Todo ตัวอย่างที่เพิ่มไว้ให้:');
    displayTodos(todoService.getAllTodo());
    
    // เริ่มต้น interactive menu
    promptUser();
}

// เรียกใช้ฟังก์ชันหลัก
main();
