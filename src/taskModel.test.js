import {filterTasks,taskStats,normalizeTasks,localDay} from './taskModel';
const tasks=[{id:'1',taskTitle:'Write report',status:'incomplete',dueDate:'2026-12-09',priority:'high'},{id:'2',taskTitle:'Read',status:'progress',dueDate:'2026-12-08'},{id:'3',taskTitle:'Done',status:'complete',dueDate:'2026-12-09'},{id:'4',taskTitle:'Plan',status:'incomplete',dueDate:'2026-12-10'}];
test('local calendar dates avoid UTC shifting',()=>expect(localDay(new Date(2026,11,9,0,10))).toBe('2026-12-09'));
test('counts exclude completed tasks from due and overdue',()=>expect(taskStats(tasks,'2026-12-09')).toEqual({total:4,completed:1,progress:1,today:1,overdue:1,percent:25}));
test('filters combine search, priority and date',()=>expect(filterTasks(tasks,{view:'today',query:'REPORT',priority:'high',today:'2026-12-09'}).map(t=>t.id)).toEqual(['1']));
test('upcoming and overdue only include open dated tasks',()=>{expect(filterTasks(tasks,{view:'overdue',today:'2026-12-09'}).map(t=>t.id)).toEqual(['2']);expect(filterTasks(tasks,{view:'upcoming',today:'2026-12-09'}).map(t=>t.id)).toEqual(['4']);});
test('legacy tasks remain intact and receive defaults',()=>expect(normalizeTasks([{id:'old',taskTitle:'Old',status:'complete'}])[0]).toEqual({id:'old',taskTitle:'Old',status:'complete',priority:'medium',dueDate:'',notes:''}));
