# Integration Testing Instructions

These tasks require manual verification in a browser with the dev server running.

## Task 7.2: Test Full Flow

1. Start the dev server:
   ```bash
   cd edu-platform/frontend
   npm run dev
   ```

2. Open http://localhost:5173 in your browser

3. Open the browser console (F12 or right-click → Inspect → Console)

4. Paste and run this code:
   ```javascript
   (async () => {
     try {
       console.log('Testing full flow...');
       
       // Import the service
       const { loadCourses, loadCourse, loadUnit } = await import('/src/services/contentService.ts');
       
       console.log('1. Loading courses...');
       const registry = await loadCourses();
       console.log('✓ Courses loaded:', registry.courses.length, 'courses');
       
       console.log('2. Loading course bd1-mysql...');
       const course = await loadCourse('bd1-mysql');
       console.log('✓ Course loaded:', course.title, course.units.length, 'units');
       
       console.log('3. Loading unit unit-1...');
       const unit = await loadUnit('bd1-mysql', 'unit-1');
       console.log('✓ Unit loaded:', unit.title);
       
       console.log('✓ All tests passed!');
     } catch (error) {
       console.error('✗ Test failed:', error);
     }
   })();
   ```

5. Expected output:
   - ✓ Courses loaded: 2 courses
   - ✓ Course loaded: Bases de Datos 1 - MySQL 1 units
   - ✓ Unit loaded: Introducción a Bases de Datos
   - ✓ All tests passed!

## Task 7.3: Verify Cache Works

1. With the dev server still running and browser console open

2. Open the Network tab in DevTools (Network tab)

3. Clear the Network tab

4. Paste and run this code:
   ```javascript
   (async () => {
     try {
       const { loadCourse, clearCache } = await import('/src/services/contentService.ts');
       
       // Clear cache first
       clearCache();
       
       console.log('First load (should fetch from network)...');
       const course1 = await loadCourse('bd1-mysql');
       console.log('✓ First load complete');
       
       console.log('Second load (should use cache)...');
       const course2 = await loadCourse('bd1-mysql');
       console.log('✓ Second load complete');
       
       console.log('Check Network tab - should see only 1 request for bd1-mysql.json');
     } catch (error) {
       console.error('✗ Test failed:', error);
     }
   })();
   ```

5. Expected result:
   - Network tab shows only 1 request to `/content/bd1-mysql.json`
   - Second call returns immediately without network request

## Verification Checklist

- [ ] Task 7.2: Full flow works without errors
- [ ] Task 7.3: Cache prevents duplicate network requests
