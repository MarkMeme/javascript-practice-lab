# Shelf label inspector

Make a tool for checking a batch of library shelf labels. This project follows lessons 134–146 on regular expressions.

## Build it

1. Split the entered text into lines and trim each line. Skip empty lines.
2. Validate the whole label against the rule printed on the page.
3. List each nonempty label as valid or invalid and report the two totals.

## Check your work

For AB-007, ab-007, and ZY-100 on separate lines, show two valid labels and one invalid label.

Test a four-digit number, a trailing letter, and a blank line. A partial match must never pass.
