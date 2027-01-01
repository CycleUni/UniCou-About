# File Formats for Importing Questions

How to prepare Excel, CSV, Zuvio and QTI files. For the steps, see [Question Bank](/en/guide/teacher/questions#importing-questions).

## Columns in Excel and CSV {#columns}

One question per row, with the column names in the first row.

| Column | Required | Content |
| --- | --- | --- |
| **type** | Yes | `single`, `multi` or `text` |
| **prompt** | Yes | The question |
| **option1, option2…** | For choice questions | Or Option A, Option B…, or A, B… |
| **correct** | No | Option numbers (1, 2…), letters (A, B…) or the option text; separate several with commas |
| **allow_other** | No | yes / no |
| **chapter** | No | Created if it doesn't exist |
| **tags** | No | Comma-separated |
| **misconception1, misconception2…** | No | For the option with the same number; only teachers and TAs see them |

When the options themselves are numbers, give the correct answer as letters so they are not mistaken for positions.

## What Excel converts by itself {#excel}

Excel turns entries like `1/2` or `3-4` into dates, `50%` into 0.5 and fractions into decimals, and the import reads the converted value. The template's columns are already formatted as text; in your own file, format the columns as Text before typing, or use CSV (saved as UTF-8).

## Moving from Zuvio {#zuvio}

On each question in Zuvio choose More → Download data, then select all the files at once on the import page (up to 200, 1 MB each and 20 MB together). Single choice, multiple choice and open-answer questions are supported. Students' answers are not imported.

## QTI question banks {#qti}

QTI 3.0, 2.x and 1.2 question banks can be imported (a `.zip` package or a single `.xml` file, with pictures), up to 200 questions and 20 MB. Question banks in the Wisdom Master QTI 1.2 shape can also be imported, and their categories are mapped to chapters and tags.

Single choice, multiple choice, true/false, fill-in-the-blank and short answer are supported; other question types are listed in the preview.
