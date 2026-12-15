# facility-database

This project is a NoSQL databse implementation for the management of hierarchical relationships of a cultural facility system. The system tracks provinces, municipalities, facilities, rooms, and the activities hosted within them.

This was originally built as part of a university database systems module, focusing on translating a relational Entity Relationship Diagram (ERD) into document based MongoDB architecture.

# Data Model Design

Embedding:
  Embedded rooms array directly in the Facility documents. Rooms belong exclusively to a facility and are thus are unlikely to be queried independently across multiple facilities.
Referencing:
  Used referencing for 'Municipalities', 'Provinces', and 'Activities' to prevent data duplication and for size management purposes.

Collections Created:
- provinces
- municipalities
- facilities (contains embedded array)
- activities
- uses (functions as an intersection collection for tracking which facility hosts which ac  

# Key Queries & Aggregations

The queries.js file contains full set of database operations such as:
- Database & Collection Creation:
  Setting up database and insertion of data
- Facility & Room Retrieval:
  Querying specific facility & displaying embedded room details
- Population Filtering:
  Retrieving municipalities with avg population of 3.5 million or more
- Multi-collecton Joins:
  Used aggregation pipelines to pull data from activities, uses, facilities, municipalities, and provinces collections   to generate a comprehensive report of where and when activities are taking place.

  # Built With:
  - MongoDB 
  - MongoDB Shell
 
  # Repository Contents
- `queries.js` — Complete MongoDB shell script containing database creation, collection setup, sample document inserts, and all aggregation queries.
- `README.md` — Project overview and data model explanation.

# How to Run
1. Open MongoDB Shell (`mongosh`).
2. Copy the contents of `queries.js` and paste into the shell, or run:
