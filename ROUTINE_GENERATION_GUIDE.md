# Routine Auto-Generation System - User Guide

## 🎯 Overview

Your **Class Schedule Manager** now has a powerful routine auto-generation system that can create multiple scheduling versions based on your institution's master data (courses, teachers, classrooms, batches, sections, time slots).

### Two Ways to Create Classes:

1. **Manual**: Create classes one by one using the "Add Class" button (existing method)
2. **Auto-Generate** (NEW): Set up master data and generate multiple routine versions automatically

---

## 📋 How to Use the Auto-Generation System

### Step 1: Setup Master Data

Click **"Setup & Generate"** on the home page, then go to **"Manage Master Data"**.

You need to configure 6 types of master data:

#### 1. **Courses** 📚

Add all courses offered at your institution.

- **Course Code**: SE-212, CSE-301, etc.
- **Title**: Full course name
- **Description**: (Optional)
- **Type**: Theory / Lab / Practical / Mixed
- **Credits**: Credit hours

Example:

```
Code: SE-212
Title: Software Requirement Specifications & Analysis
Type: Theory
Credits: 3
```

#### 2. **Teachers** 👨‍🏫

Add all instructors who will teach classes.

- **Name**: Full name
- **Email**: Contact email
- **Phone**: Contact number
- **Specialization**: Area of expertise
- **Qualifications**: Degrees/certifications
- **Max Classes Per Week**: Maximum load

#### 3. **Classrooms** 🏫

Add all physical spaces where classes will be held.

- **Name/Number**: Room 101, Lab A, etc.
- **Capacity**: Number of students
- **Type**: Lecture / Lab / Seminar / Practical

#### 4. **Time Slots** ⏰

Define available class times for each day of the week.

- **Name**: Morning Slot 1, Afternoon Slot, etc.
- **Day**: Monday-Sunday
- **Start Time**: HH:MM format (e.g., 09:00)
- **End Time**: HH:MM format (e.g., 11:00)

Example:

```
Morning Slot 1: Monday 9:00-11:00
Morning Slot 2: Tuesday 9:00-11:00
Afternoon Slot 1: Monday 2:00-4:00
```

#### 5. **Batches** 📊

Add year levels or program batches.

- **Name**: 1st Year, 2nd Year, 3rd Year
- **Description**: (Optional)

#### 6. **Sections** 👥

Add groups/sections within batches.

- **Name**: Section A, Section B, etc.
- **Description**: (Optional)

---

### Step 2: Define Course Requirements

Go to **Setup & Generate → Course Requirements**

Specify which courses are needed for each batch/section combination and how often they meet per week.

| Course Code | Batch    | Section   | Frequency |
| ----------- | -------- | --------- | --------- |
| SE-212      | 1st Year | Section A | 2x/week   |
| SE-212      | 1st Year | Section B | 2x/week   |
| SE-222      | 2nd Year | Section A | 3x/week   |

The system will use this to auto-assign courses to the right batch/section combinations when generating routines.

---

### Step 3: Create Template & Generate Routines

Go to **Setup & Generate → Generate Routines**

1. **Enter Template Name**: e.g., "Spring 2026 Schedule"
2. **Select Batches**: Choose which year levels to include
3. **Select Sections**: Choose which groups to include
4. **Select Time Slots**: Pick the available time slots to use
5. **Choose Version Count**: 2 or 3 versions
6. **Click "Generate Routines"**

#### What Happens:

- System creates 2-3 different routine versions
- **Version 1**: Morning-focused schedule (teachers/rooms rotated)
- **Version 2**: Balanced schedule
- **Version 3**: Afternoon-focused schedule
- Each course is assigned to one teacher + one classroom per batch/section
- Teachers and rooms rotate between versions for variation

---

### Step 4: View & Edit Routines

Your generated routines appear in the **Classes Schedule** with a visual timetable grid showing:

- Days of the week (Mon-Sun)
- Time slots (6am-11pm)
- Color-coded class blocks
- Course details, teachers, rooms, student count

#### Edit a Class:

1. Click on a class block in the timetable
2. Click "Edit" button
3. Modify any details
4. Save changes

#### Delete a Class:

1. Click on a class block
2. Click "Delete" button
3. Confirm deletion

---

## 📊 Example Workflow

### Scenario: First-Year Engineering, Semester 1

**Step 1: Setup Master Data**

- Add 4 courses: SE-212, SE-222, SE-232, CSE-201
- Add 5 teachers: Dr. Ahmad, Dr. Fatima, Mr. Hassan, Ms. Aisha, Dr. Karim
- Add 3 classrooms: Room 101 (capacity 50), Room 102 (capacity 50), Lab A (capacity 30)
- Add time slots:
  - Morning Slot 1: Mon-Fri 09:00-11:00
  - Morning Slot 2: Mon-Fri 11:00-13:00
  - Afternoon Slot: Mon-Fri 14:00-16:00
- Add 1 batch: "1st Year"
- Add 2 sections: "Section A", "Section B"

**Step 2: Define Requirements**

- All 4 courses for 1st Year, Section A (2x/week each)
- All 4 courses for 1st Year, Section B (2x/week each)
  = 8 course requirements total

**Step 3: Generate**

- Template: "1st Year Spring 2026"
- Batches: 1st Year
- Sections: Section A, Section B
- Time Slots: All 3 slots
- Versions: 2

**Result**: 2 different routine versions with all courses scheduled, teachers/rooms automatically assigned, ready to view and edit!

---

## 🎨 Visual Features

### Timetable Grid

The schedule shows a weekly grid with:

- **Color-coded blocks**: Each class has a unique color
- **Class Info**: Course code, title excerpt, teachers, rooms
- **Time Display**: Start and end time
- **Student Count**: Number of enrolled students
- **Break Count**: Number of breaks within the class

### Click to View Details

Click any class block to see:

- Full course title
- All teachers assigned
- All classrooms assigned
- Schedule (days and time)
- Duration (excluding breaks)
- Student information
- Any configured breaks/recesses

---

## 💡 Tips & Best Practices

### For Best Results:

1. **Balanced Resources**: Add enough teachers and classrooms to avoid conflicts
2. **Clear Naming**: Use descriptive names for courses, rooms, and teachers
3. **Time Slot Planning**: Define time slots that match your institution's schedule
4. **Review Generated Versions**: Compare the 2-3 versions to pick the best one
5. **Manual Adjustments**: Don't hesitate to edit individual classes after generation

### Common Adjustments After Generation:

- Swap teachers between parallel sections
- Change classroom assignments if needed
- Move classes to different time slots
- Adjust start/end times to avoid conflicts
- Add breaks/recesses for meals or breaks

---

## 🔄 Workflow Options

### Option A: Pure Auto-Generation

1. Setup all master data
2. Generate routines with a single click
3. Use as-is or make minor tweaks

### Option B: Mixed Approach

1. Setup master data
2. Generate routines as a starting point
3. Edit and adjust individual classes

### Option C: Manual Creation

1. Use "Add Class" button to create classes one by one
2. Full control over each class details
3. No master data required

---

## 📱 Storage

All data is stored locally in your browser's localStorage:

- No external database needed
- No internet required after initial setup
- Data persists between sessions
- Completely private to your device

⚠️ **Note**: Clear browser data will erase all schedules. Consider exporting data if needed.

---

## ❓ FAQ

**Q: Can I generate routines without setting up all master data?**
A: All 6 master data types are required before generation.

**Q: Can I have more than 3 versions?**
A: Currently supports 2-3 versions. You can manually create additional variations.

**Q: Can courses appear multiple times per week with different times?**
A: Yes, through the frequency setting in course requirements. System will create multiple class blocks for each frequency.

**Q: Can I have multiple teachers teaching the same class together?**
A: The system assigns one teacher per class. You can manually edit after generation to add co-teachers.

**Q: Can I delete a generated routine and try again?**
A: Yes, delete individual classes or start fresh with a new template.

**Q: How do I back up my schedules?**
A: Consider taking screenshots or exporting class data manually.

---

## 🚀 Getting Started Now!

1. Click **"Setup & Generate"** on the home page
2. Start with the **"Manage Master Data"** tab
3. Add your institution's courses, teachers, classrooms, and time slots
4. Define course requirements
5. Generate your first routine version!

Enjoy automated scheduling! 🎉
