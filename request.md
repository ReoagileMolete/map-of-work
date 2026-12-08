# Future-State Overview

The future collection workflow processes each statement request by municipality, account number, and billing period. It retrieves the municipality URL from the portal register, uses a UiPath credential asset, downloads and validates the correct PDF, checks for an existing record, and updates processing and delivery status with a link to the saved PDF. [Open the future process map](process.bpmn); `process.bpmn` is the source of truth for the model. (converting from wiki/to-be)
