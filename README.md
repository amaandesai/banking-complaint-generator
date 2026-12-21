# Banking Complaint Generator

Turn your account of an issue into a draft you can review and send yourself.

## Run locally

Extract the ZIP and open `index.html` in a modern browser. All HTML, CSS and JavaScript are in that file. No installation, network or bank login is required. **Try example** replaces your entries with fictional data. **Clear all** resets the page.

## Draft a complaint

Select a subject, enter the event date, describe events in order and specify the remedy. Amount, reference, evidence description and name are optional. The example requests an explanation without assuming an error. Blank names produce a placeholder.

The long-number check is a precaution. It may reject long case references and cannot detect all private data. Use masked references and omit credentials. This is plain text, with no attachment upload, mail integration or automatic filing.

## Assumptions and limitations

Review dates, facts and requested action before sending. This tool cannot file a complaint, verify evidence, determine liability or assess deadlines. It adds no regulatory claims. Select the text to copy it only if you trust your clipboard.

## Privacy

The source does not send data or write to browser storage. It blocks network requests through a content security policy. Use a trusted browser offline. Browser extensions, session restore, keyboards, clipboard history and files you save are outside its control. Clear the page when finished. Never include real personal data, financial documents or screenshots of transactions in a public repository, issue or pull request.

## Test and contribute

Run `node test.cjs` with Node.js 18+ from this folder. Tests exercise the calculation or drafting function directly from the HTML. No packages are required. For a manual check, try the example, edit a field to invalidate the result, run again, then clear the page. Include a fictional regression case with any fix.

To publish, upload the extracted files at the root of a new repository. The HTML can also be served as a static site. Publish only the project files. Keep all user data separate.

## License

MIT. See LICENSE.
