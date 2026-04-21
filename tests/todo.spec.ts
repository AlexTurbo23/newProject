import { test, expect } from '@playwright/test';
import { feature, story, severity, description, tag } from 'allure-js-commons';
import { TodoPage } from '../pages/TodoPage';

test.describe('TodoMVC — CRUD operations', () => {
  let todoPage: TodoPage;

  test.beforeEach(async ({ page }) => {
    todoPage = new TodoPage(page);
    await todoPage.goto();
  });

  test('should add a new todo item', async () => {
    await feature('Todo CRUD');
    await story('Add todo item');
    await severity('critical');
    await description(
      'Verifies that a new todo item can be added and appears correctly in the list.'
    );
    await tag('smoke');
    await tag('regression');

    await test.step('Add a new todo "Buy groceries"', async () => {
      await todoPage.addTodo('Buy groceries');
    });

    await test.step('Verify the todo list contains exactly 1 item', async () => {
      await expect(todoPage.todoItems).toHaveCount(1);
    });

    await test.step('Verify the todo text is "Buy groceries"', async () => {
      await expect(todoPage.todoItems.first()).toContainText('Buy groceries');
    });
  });

  test('should add multiple todo items', async () => {
    await feature('Todo CRUD');
    await story('Add todo item');
    await severity('normal');
    await description(
      'Verifies that multiple todo items can be added sequentially to the list.'
    );
    await tag('regression');

    await test.step('Add three todo items', async () => {
      await todoPage.addTodo('Task 1');
      await todoPage.addTodo('Task 2');
      await todoPage.addTodo('Task 3');
    });

    await test.step('Verify the todo list contains exactly 3 items', async () => {
      await expect(todoPage.todoItems).toHaveCount(3);
    });
  });

  test('should complete a todo item', async () => {
    await feature('Todo CRUD');
    await story('Complete todo item');
    await severity('critical');
    await description(
      'Verifies that a todo item can be marked as completed and receives the "completed" CSS class.'
    );
    await tag('smoke');
    await tag('regression');

    await test.step('Add a new todo "Read a book"', async () => {
      await todoPage.addTodo('Read a book');
    });

    await test.step('Mark "Read a book" as completed', async () => {
      await todoPage.completeTodo('Read a book');
    });

    await test.step('Verify the item has the "completed" CSS class', async () => {
      const item = todoPage.todoItems.filter({ hasText: 'Read a book' });
      await expect(item).toHaveClass(/completed/);
    });
  });

  test('should show correct active todo count', async () => {
    await feature('Todo CRUD');
    await story('Todo counter');
    await severity('normal');
    await description(
      'Verifies that the active items counter decrements correctly when a todo is completed.'
    );
    await tag('regression');

    await test.step('Add three todo items', async () => {
      await todoPage.addTodo('Task 1');
      await todoPage.addTodo('Task 2');
      await todoPage.addTodo('Task 3');
    });

    await test.step('Complete "Task 1"', async () => {
      await todoPage.completeTodo('Task 1');
    });

    await test.step('Verify the active items counter shows 2', async () => {
      const count = await todoPage.getTodoCount();
      expect(count).toBe(2);
    });
  });
});

test.describe('TodoMVC — Filters', () => {
  let todoPage: TodoPage;

  test.beforeEach(async ({ page }) => {
    todoPage = new TodoPage(page);
    await todoPage.goto();
    await todoPage.addTodo('Task 1');
    await todoPage.addTodo('Task 2');
    await todoPage.completeTodo('Task 1');
  });

  test('should filter active todos', async () => {
    await feature('Filters');
    await story('Active filter');
    await severity('critical');
    await description(
      'Verifies that the Active filter shows only incomplete (pending) todo items.'
    );
    await tag('smoke');
    await tag('regression');

    await test.step('Apply the "Active" filter', async () => {
      await todoPage.filterByActive();
    });

    await test.step('Verify only 1 item is visible', async () => {
      await expect(todoPage.todoItems).toHaveCount(1);
    });

    await test.step('Verify the visible item is "Task 2"', async () => {
      await expect(todoPage.todoItems.first()).toContainText('Task 2');
    });
  });

  test('should filter completed todos', async () => {
    await feature('Filters');
    await story('Completed filter');
    await severity('critical');
    await description('Verifies that the Completed filter shows only finished todo items.');
    await tag('smoke');
    await tag('regression');

    await test.step('Apply the "Completed" filter', async () => {
      await todoPage.filterByCompleted();
    });

    await test.step('Verify only 1 item is visible', async () => {
      await expect(todoPage.todoItems).toHaveCount(1);
    });

    await test.step('Verify the visible item is "Task 1"', async () => {
      await expect(todoPage.todoItems.first()).toContainText('Task 1');
    });
  });

  test('should show all todos when All filter is selected', async () => {
    await feature('Filters');
    await story('All filter');
    await severity('normal');
    await description(
      'Verifies that switching to the All filter restores the complete todo list after using another filter.'
    );
    await tag('regression');

    await test.step('Apply the "Completed" filter', async () => {
      await todoPage.filterByCompleted();
    });

    await test.step('Switch back to the "All" filter', async () => {
      await todoPage.filterByAll();
    });

    await test.step('Verify all 2 items are visible', async () => {
      await expect(todoPage.todoItems).toHaveCount(2);
    });
  });
});

test.describe('TodoMVC — Bulk actions', () => {
  let todoPage: TodoPage;

  test.beforeEach(async ({ page }) => {
    todoPage = new TodoPage(page);
    await todoPage.goto();
  });

  test('should clear all completed todos', async () => {
    await feature('Bulk Actions');
    await story('Clear completed');
    await severity('normal');
    await description(
      'Verifies that "Clear completed" removes all finished todos while keeping active ones intact.'
    );
    await tag('regression');

    await test.step('Add two todo items', async () => {
      await todoPage.addTodo('Task 1');
      await todoPage.addTodo('Task 2');
    });

    await test.step('Complete "Task 1"', async () => {
      await todoPage.completeTodo('Task 1');
    });

    await test.step('Click "Clear completed"', async () => {
      await todoPage.clearCompleted();
    });

    await test.step('Verify only 1 item remains in the list', async () => {
      await expect(todoPage.todoItems).toHaveCount(1);
    });

    await test.step('Verify the remaining item is "Task 2"', async () => {
      await expect(todoPage.todoItems.first()).toContainText('Task 2');
    });
  });
});
