# Python列表：有序数据集合
发布时间：2024-05-03 | 标签：#Python #列表 #数据结构

## 1. 什么是列表？
列表是Python中最基本的数据结构之一，用于存储有序的元素集合。

## 2. 创建列表
```python
# 创建空列表
empty_list = []

# 创建包含元素的列表
fruits = ["apple", "banana", "orange"]
numbers = [1, 2, 3, 4, 5]
mixed = [1, "hello", 3.14, True]
```

## 3. 访问列表元素
```python
fruits = ["apple", "banana", "orange"]

# 访问第一个元素
first_fruit = fruits[0]  # "apple"

# 访问最后一个元素
last_fruit = fruits[-1]  # "orange"

# 切片操作
some_fruits = fruits[0:2]  # ["apple", "banana"]
```

## 4. 列表操作
### 4.1 添加元素
```python
fruits = ["apple", "banana"]
fruits.append("orange")  # 在末尾添加
fruits.insert(1, "grape")  # 在指定位置插入
```

### 4.2 删除元素
```python
fruits = ["apple", "banana", "orange"]
fruits.remove("banana")  # 删除指定元素
popped = fruits.pop()  # 删除并返回最后一个元素
```

## 5. 列表方法
- `append()`：在列表末尾添加元素
- `extend()`：扩展列表
- `sort()`：排序列表
- `reverse()`：反转列表顺序