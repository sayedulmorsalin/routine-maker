# Routine Auto-Generation System - Technical Documentation

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     UI Layer (React Components)              │
│  Setup Pages │ Master Data Manager │ Generate Page │ View   │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│               Service Layer (routineService.ts)              │
│  Master Data CRUD  │  Generation Logic  │  Query Functions   │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│              Data Layer (localStorage)                       │
│  9 Collection Keys for different data types                  │
└─────────────────────────────────────────────────────────────┘
```

## Data Models

### Core Types (src/types/routine.ts)

#### Master Data Entities

```typescript
interface Batch {
  id: string;
  userId: string;
  name: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

interface Section {
  id: string;
  userId: string;
  name: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

interface Teacher {
  id: string;
  userId: string;
  name: string;
  email?: string;
  phone?: string;
  qualifications?: string;
  specialization?: string;
  maxClassesPerWeek?: number;
  createdAt: Date;
  updatedAt: Date;
}

interface Course {
  id: string;
  userId: string;
  code: string;
  title: string;
  description?: string;
  credits?: number;
  type?: "theory" | "lab" | "practical" | "mixed";
  prerequisite?: string;
  createdAt: Date;
  updatedAt: Date;
}

interface Classroom {
  id: string;
  userId: string;
  name: string;
  capacity: number;
  type?: "lecture" | "lab" | "seminar" | "practical";
  amenities?: string[];
  createdAt: Date;
  updatedAt: Date;
}

interface TimeSlot {
  id: string;
  userId: string;
  name: string;
  day: DayOfWeek;
  startTime: string; // HH:MM
  endTime: string; // HH:MM
  createdAt: Date;
  updatedAt: Date;
}

interface CourseRequirement {
  id: string;
  userId: string;
  courseId: string;
  batchId: string;
  sectionId: string;
  frequency: number; // times per week
  createdAt: Date;
  updatedAt: Date;
}
```

#### Configuration & Output

```typescript
interface RoutineTemplate {
  id: string;
  userId: string;
  name: string;
  description?: string;
  batchIds: string[];
  sectionIds: string[];
  courseRequirements: CourseRequirement[];
  preferredTimeSlots: TimeSlot[];
  numberOfVersions: number; // 2-3
  createdAt: Date;
  updatedAt: Date;
}

interface GeneratedRoutine {
  id: string;
  userId: string;
  templateId: string;
  versionNumber: number;
  name: string;
  classes: ClassSchedule[];
  createdAt: Date;
  updatedAt: Date;
  notes?: string;
}
```

## Service Functions

### CRUD Pattern (Implemented for all master data)

Each data type follows this pattern:

```typescript
// Read
export const getXXXs(userId: string): Promise<XXX[]>
export const getXXX(xxxId: string): Promise<XXX | null>

// Create
export const createXXX(data: OmitTimestamps<XXX>): Promise<string>

// Update (optional for some types)
export const updateXXX(xxxId: string, updates: Partial<XXX>): Promise<void>

// Delete
export const deleteXXX(xxxId: string): Promise<void>
```

### Generation Function

```typescript
export const generateRoutineVersions(
  templateId: string,
  userId: string
): Promise<GeneratedRoutine[]>
```

**Algorithm:**

1. Fetch template configuration
2. Load all master data (teachers, courses, classrooms, time slots)
3. Filter course requirements for selected batches/sections
4. For each version (1 to N):
   - Iterate through requirements
   - Assign teachers (round-robin rotation)
   - Assign classrooms (round-robin rotation)
   - Create ClassSchedule objects with:
     - Rotated teacher/classroom assignments per version
     - Schedule times from selected time slots
     - Metadata (batch, section, course details)
5. Save all generated routines to localStorage
6. Return array of GeneratedRoutine objects

### Storage Functions

```typescript
// Get all generated routines for a user
export const getGeneratedRoutines(userId: string): Promise<GeneratedRoutine[]>

// Get single routine by ID
export const getGeneratedRoutine(routineId: string): Promise<GeneratedRoutine | null>

// Update a generated routine (after manual edits)
export const updateGeneratedRoutine(
  routineId: string,
  updates: Partial<GeneratedRoutine>
): Promise<void>
```

## Page Structure

### /setup (Setup Dashboard)

- **Tab 1: Overview** - How the system works, quick start guide
- **Tab 2: Manage Master Data** - Card grid linking to 6 master data types
- **Tab 3: Generate Routines** - Links to generation page

### /setup/[type] (Master Data Pages)

Pages for managing: courses, teachers, classrooms, timeslots, batches, sections

**Component**: `MasterDataManager` (reusable)

- Dynamic form based on field configuration
- CRUD operations via service functions
- List view with edit/delete buttons

### /setup/requirements (Course Requirements)

- Table view of all requirements
- Add new requirement form
- Delete individual requirements
- Shows enriched data (course names, batch names, section names)

### /setup/generate (Template & Generation)

- Form to create template
- Checkboxes to select batches/sections/time slots
- Radio buttons for version count (2 or 3)
- Recent generated routines sidebar

### /routines (View Generated Routines)

- Sidebar: List of all generated routines
- Main panel: Selected routine's timetable
- Click to switch between versions
- Edit individual classes in the routine

## Component Design

### MasterDataManager (Reusable)

**Props:**

```typescript
interface MasterDataManagerProps {
  title: string;
  description: string;
  fields: FieldConfig[];
  onLoad: () => Promise<Item[]>;
  onCreate: (data) => Promise<string>;
  onUpdate?: (id, data) => Promise<void>;
  onDelete: (id) => Promise<void>;
  renderItem?: (item) => ReactNode;
}
```

**Features:**

- Dynamic form generation based on field config
- Support for text, textarea, number, select inputs
- Add/Edit/Delete workflow
- Loading states
- Error handling

## Data Storage

### localStorage Keys

```
routine-maker-batches
routine-maker-sections
routine-maker-teachers
routine-maker-courses
routine-maker-classrooms
routine-maker-timeslots
routine-maker-course-requirements
routine-maker-routine-templates
routine-maker-generated-routines
```

### Data Format

All collections stored as JSON arrays:

```typescript
[
  { id: "batch-123456", userId: "default-user", name: "1st Year", ... },
  { id: "batch-234567", userId: "default-user", name: "2nd Year", ... }
]
```

## Version Generation Logic

For each version, teachers and classrooms rotate:

**Example with 5 teachers, 3 classrooms:**

Version 1:

- Class 1 → Teacher[0], Classroom[0]
- Class 2 → Teacher[1], Classroom[1]
- Class 3 → Teacher[2], Classroom[2]
- Class 4 → Teacher[3], Classroom[0]
- Class 5 → Teacher[4], Classroom[1]

Version 2:

- Class 1 → Teacher[1], Classroom[1]
- Class 2 → Teacher[2], Classroom[2]
- Class 3 → Teacher[3], Classroom[0]
- Class 4 → Teacher[4], Classroom[1]
- Class 5 → Teacher[0], Classroom[2]

_(Rotation achieved via modulo: `index % arrayLength`)_

## User ID Handling

Current implementation:

- Hard-coded `userId: 'default-user'` throughout
- All functions accept userId as parameter
- Enables future multi-user support

**To add authentication:**

1. Replace 'default-user' with `getCurrentUserId()`
2. Update all service calls to use dynamic userId
3. Add user context/session management

## Error Handling

### Storage Operations

- Try-catch blocks on all localStorage access
- Check for browser environment (`typeof window`)
- Return empty arrays/null on errors
- Console.error logging for debugging

### User Input

- Form validation (required fields)
- Confirm dialogs on delete operations
- Alert messages for validation errors

## Performance Considerations

### Optimization Opportunities

1. **Caching**: Cache master data lookups
2. **Lazy Loading**: Load course requirements on demand
3. **Pagination**: Limit list renders with pagination
4. **Memoization**: Memoize component renders with React.memo

### Current Limitations

- Full localStorage read on each operation
- No indexing/search optimization
- Entire routines stored even with single class change
- No data compression

## Testing Checklist

- [ ] Create courses, teachers, classrooms, time slots, batches, sections
- [ ] Add course requirements
- [ ] Generate 2-version template
- [ ] Verify 2 routines created with different teacher/room assignments
- [ ] Generate 3-version template
- [ ] Edit individual classes in generated routine
- [ ] Delete classes from routine
- [ ] Verify data persists after page reload
- [ ] Create multiple templates
- [ ] Switch between generated versions
- [ ] Test with missing master data (should prevent generation)

## Future Enhancements

1. **Export to PDF**: Generate printable schedules
2. **Conflict Detection**: Alert on teacher/classroom overlaps
3. **Advanced Scheduling**: Constraint-based generation
4. **Batch Operations**: Move all classes to new time slot
5. **Templates Library**: Save/load template configurations
6. **Analytics**: Track utilization, load balancing
7. **Email Integration**: Send schedules to participants
8. **API Backend**: Sync to cloud database
9. **Multi-Tenant**: Full user authentication and data isolation
10. **Customization**: Configurable generation rules per institution
