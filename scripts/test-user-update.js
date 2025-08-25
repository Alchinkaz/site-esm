// Тест исправления ошибок updateUser
console.log('🧪 Тестирование исправления ошибок updateUser...')

// Импортируем supabaseService
import { supabaseService } from '../lib/supabase-service.js'

async function testUserUpdate() {
  try {
    console.log('1. Получаем список пользователей...')
    const users = await supabaseService.getUsers()
    console.log(`✅ Найдено пользователей: ${users.length}`)
    
    if (users.length > 0) {
      const testUser = users[0]
      console.log(`2. Тестируем обновление пользователя: ${testUser.username}`)
      
      const updatedUser = await supabaseService.updateUser(testUser.id, { 
        last_login: new Date().toISOString() 
      })
      
      if (updatedUser) {
        console.log('✅ Обновление пользователя прошло успешно!')
        console.log('Обновленные данные:', {
          id: updatedUser.id,
          username: updatedUser.username,
          last_login: updatedUser.last_login
        })
      } else {
        console.log('⚠️ Обновление пользователя вернуло null (но без ошибки)')
      }
    } else {
      console.log('⚠️ Нет пользователей для тестирования')
    }
    
    console.log('3. Тестируем updateLastLogin...')
    if (users.length > 0) {
      await supabaseService.updateLastLogin(users[0].id)
      console.log('✅ updateLastLogin выполнен без ошибок')
    }
    
  } catch (error) {
    console.error('❌ Ошибка в тесте:', error)
  }
}

// Запускаем тест
testUserUpdate()
