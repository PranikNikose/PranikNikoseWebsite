# Requirements and Enhancements


## 0. Code Categorization
How can we categorize and organize code snippets by technology within the same HTML page or user interface?
Required categories:
- Java
- Kubernetes (K8s)
- Docker
- Shell Scripting
- SQL
- YAML (YML)
Requirements:
- Each technology should have a separate section or filter.
- Code snippets should be displayed with proper syntax highlighting.
- Users should be able to navigate between technology categories easily.
- Keep everything within the same HTML page or application interface.



## 2. Maintain Sheet-Wise Question Ordering
When multiple sheets (e.g., four sheets) are selected for deduplication:
- Display all questions from Sheet 1 first.
- Then display all questions from Sheet 2.
- Follow the same order for Sheets 3 and 4.
- Maintain the original question order within each sheet.
- Do not globally sort questions or rearrange their original sequence.

## 3. Answer Show/Hide Functionality (Normal Mode)
This functionality must be configurable through a feature flag.
When enabled:
- Provide a checkbox to enable **Hide All Answers** mode.
- Only questions should be displayed initially when this mode is enabled.
- Add a toggle icon against each question.
- On clicking the icon, display the corresponding answer.
- On clicking it again, hide the answer.
- Allow individual answers to be expanded or collapsed independently.
When disabled:
- Retain the existing answer display functionality without changing the current behavior.

## 4. Support Multiple Answers for a Single Question
- Allow multiple answers to be associated with a single question.
- Display clear labels such as Answer 1, Answer 2, Answer 3, etc.
- Provide separate show/hide controls for each answer.
- Allow users to expand or collapse each answer independently.
- Ensure that existing single-answer questions continue to work without any changes.

## 5. Customizable Display Columns (Normal Mode)
Provide checkboxes to control which fields are visible on the normal page.
Available fields:
- Serial Number
- Question
- Answer
- Difficulty Level
- Technology / Category
- Duplicate Status
- Reference
- Like / Favorite
Requirements:
- Users should be able to select which fields to display.
- Hide fields that are not selected.
- Allow users to change visibility without refreshing the page.
- Provide sensible default visibility settings.
- Preserve the selected visibility preferences where applicable.

## 6. Favorites and Personal Notes
- Allow a user to mark any question as Favorite (star icon on each question).
- Allow a short personal note to be added to any question.
- Add a filter to show only Favorites, and only questions that have notes.
- Store favorites and notes in the browser only (never in index.html or Excel).
- Allow export and import of favorites and notes as a JSON file, so they can be moved between devices.

## 7. Preparation Progress Tracking
- Allow each question to be marked as Known, Need Revision or Not Started.
- Add a filter by status, and show a progress summary per sheet (for example: 120 / 315 known).
- Provide a "Revise later" list built from Need Revision questions.
- Interview Mode should be able to pick only Need Revision or Not Started questions.
- Store progress in the browser only, and allow Reset progress per sheet or for all sheets.

## 8. Interview Mode Enhancements
- Add an option to exclude questions marked Duplicate = Yes.
- Add an option to pick only Favorites or only Need Revision questions.
- Add an optional per-question timer with a warning when time is nearly over.
- Show a session summary at the end: questions asked, time taken, and questions to revise.
- Keep the existing Interview Mode behavior unchanged when the options are not used.

## 9. Search Improvements
- Highlight the matched words in the question and answer.
- Allow searching only in Question, only in Answer, or in both.
- Match words in any order and ignore case, extra spaces and punctuation.
- Show the number of matches per sheet while searching.
- Keep the current search behavior as the default.

## 10. Share and Restore Filter State
- Put the active filters, search text and selected sheets in the page URL.
- Opening that URL should restore the same view.
- Add a "Copy link" button for the current view.
- Do not include personal values (My details, notes, favorites) in the URL.

## 11. Keyboard Shortcuts and Reading Comfort
- Shortcuts for next and previous question, show or hide answer, focus the search box, and switch mode.
- Show a small help panel listing all shortcuts.
- Add a font size control (small, normal, large) that is saved in the browser.
- Make shortcuts ignore keys typed inside input boxes.

## 12. Export and Print
- Export the currently filtered questions to PDF, Markdown or CSV.
- Choose whether to include answers, notes and tags in the export.
- Print view should be clean: no filters, buttons or panels.
- Apply the active filters, including Duplicate = No, to what is exported.

## 13. More Personal Variables
- Extend the "My details" panel beyond Experience, Current CTC and Expected CTC.
- Examples: notice period, current company, location, current role.
- Excel uses {{tag}} placeholders; real values stay only in the user's browser.
- Unfilled values show a neutral default, and unknown tags are left untouched.
- Add a check in Verify that no real personal value is present in index.html.

## 14. Data Quality Report (manage.bat)
- Add a menu option that reports problems in the Excel data without changing it.
- Report rows with no answer, no level, no topic, or a missing Sr.No.
- Report duplicate questions, within a sheet and across sheets, with Excel row numbers.
- Report Sr.No values that repeat within a sheet.
- Report any {{tag}} that is not one of the supported personal variables.

## 15. Centralized Feature Flag Configuration (Applicable to All Features)
**Important: Every new functionality introduced in this enhancement must be independently configurable through feature flags.**
Requirements:
- Maintain a centralized configuration section for all feature flags.
- Each functionality must have its own independent ON/OFF flag.
- Turning a flag ON should enable the corresponding functionality.
- Turning a flag OFF should disable the corresponding functionality and preserve the existing application behavior.
- Avoid hardcoding feature availability across multiple places.
- Make it easy to introduce new feature flags in the future.
- Ensure disabling one feature does not affect other enabled features.
- Provide sensible default values for all flags.
- Configuration changes should not require code modifications or redeployment wherever runtime configuration is supported.

Suggested configuration structure:
| Feature Flag | Description | Default |
|---|---|---|
| ENABLE_CODE_CATEGORIZATION | Enable technology-wise code organization | TRUE |
| ENABLE_DUPLICATE_DETECTION | Enable cross-sheet duplicate identification | TRUE |
| ENABLE_SHEET_WISE_ORDERING | Maintain original sheet-wise ordering | TRUE |
| ENABLE_ANSWER_TOGGLE | Enable answer show/hide functionality | TRUE |
| ENABLE_MULTIPLE_ANSWERS | Support multiple answers per question | TRUE |
| ENABLE_COLUMN_VISIBILITY | Enable customizable display columns | TRUE |
| ENABLE_DUPLICATE_REFERENCE | Display original question references | TRUE |
| ENABLE_ANSWER_PREFERENCES | Save answer visibility preferences | TRUE |
| ENABLE_FAVORITES_NOTES | Favorites and personal notes | TRUE |
| ENABLE_PROGRESS_TRACKING | Known / Need Revision / Not Started tracking | TRUE |
| ENABLE_INTERVIEW_ENHANCEMENTS | Extra Interview Mode options | TRUE |
| ENABLE_SEARCH_IMPROVEMENTS | Highlighting and search scope options | TRUE |
| ENABLE_SHAREABLE_URL | Filter state in the page URL | TRUE |
| ENABLE_KEYBOARD_SHORTCUTS | Keyboard shortcuts and font size control | TRUE |
| ENABLE_EXPORT_PRINT | Export to PDF / Markdown / CSV and print view | TRUE |
| ENABLE_PERSONAL_VARIABLES | My details panel and {{tag}} substitution | TRUE |
| ENABLE_DATA_QUALITY_REPORT | Data quality report in manage.bat | TRUE |

## 16. Implementation Guidelines
- Do not break or modify existing functionality unnecessarily.
- Maintain backward compatibility.
- Implement each feature independently.
- Keep the existing UI behavior when a feature flag is disabled.
- Avoid unnecessary code duplication.
- Follow clean, modular and maintainable coding practices.
- Ensure all existing features continue to work as expected.
- Test both enabled and disabled scenarios for every feature flag.

**Final Objective:** Build a flexible, modular and configurable application where every enhancement can be independently enabled or disabled through centralized feature flags, without requiring changes to the underlying application code.