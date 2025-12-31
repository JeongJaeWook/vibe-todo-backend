const express = require('express');
const router = express.Router();
const Todo = require('../models/Todo');

/**
 * @route   POST /api/tasks
 * @desc    새로운 할 일 생성
 */
router.post('/', async (req, res) => {
    try {
        const { task } = req.body;
        if (!task) {
            return res.status(400).json({ error: '할 일 내용은 필수입니다.' });
        }

        const newTodo = new Todo({
            task,
            status: req.body.status || '대기'
        });
        await newTodo.save();

        res.status(201).json({
            success: true,
            message: '할 일이 성공적으로 생성되었습니다.',
            data: newTodo
        });
    } catch (err) {
        console.error('Task creation error:', err);
        res.status(500).json({ error: '할 일을 생성하는 데 실패했습니다.' });
    }
});

/**
 * @route   GET /api/tasks
 * @desc    모든 할 일 목록 조회
 */
router.get('/', async (req, res) => {
    try {
        const tasks = await Todo.find().sort({ createdAt: -1 });
        res.json({ success: true, data: tasks });
    } catch (err) {
        console.error('Task fetch error:', err);
        res.status(500).json({ error: '할 일 목록을 가져오는 데 실패했습니다.' });
    }
});

/**
 * @route   PUT /api/tasks/:id
 * @desc    특정 할 일 수정
 */
router.put('/:id', async (req, res) => {
    try {
        const { task, status } = req.body;
        const taskId = req.params.id;

        const todo = await Todo.findById(taskId);
        if (!todo) {
            return res.status(404).json({ error: '해당 할 일을 찾을 수 없습니다.' });
        }

        // 상태가 변경되었는지 확인하여 이력 저장
        if (status !== undefined && status !== todo.status) {
            todo.statusHistory.push({
                from: todo.status,
                to: status,
                updatedAt: new Date()
            });
            todo.status = status;
        }

        if (task !== undefined) {
            todo.task = task;
        }

        await todo.save();

        res.json({
            success: true,
            message: '할 일이 성공적으로 수정되었습니다.',
            data: todo
        });
    } catch (err) {
        console.error('Task update error:', err);
        res.status(500).json({ error: '할 일을 수정하는 데 실패했습니다.' });
    }
});

/**
 * @route   DELETE /api/tasks/:id
 * @desc    특정 할 일 삭제
 */
router.delete('/:id', async (req, res) => {
    try {
        const taskId = req.params.id;

        const deletedTodo = await Todo.findByIdAndDelete(taskId);

        if (!deletedTodo) {
            return res.status(404).json({ error: '삭제할 할 일을 찾을 수 없습니다.' });
        }

        res.json({
            success: true,
            message: '할 일이 성공적으로 삭제되었습니다.',
            data: deletedTodo
        });
    } catch (err) {
        console.error('Task deletion error:', err);
        res.status(500).json({ error: '할 일을 삭제하는 데 실패했습니다.' });
    }
});

module.exports = router;
