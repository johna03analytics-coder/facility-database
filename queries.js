
db.createCollection("province")
db.createCollection("municipalities")
db.createCollection("facilities")
db.createCollection("rooms")
db.createCollection("activities")
db.createCollection("uses")

// storing records into each collection

db.provinces.insertMany([
    {
        provinceCode: "WC",
        name: "Western Cape"
    },
    {
        provinceCode: "KZN",
        name: "KwaZulu-Natal"
    }
])

db.municipalities.insertMany([
    {
        munCode: "CPT",
        name: "City of Cape Town",
        avgPopulation: 4005016,
        provinceCode: "WC"
    },
    {
        munCode: "ETH",
        name: "eThekwini Metropolitan Municipality",
        avgPopulation: 3702231,
        provinceCode: "KZN"
    }
])

db.facilities.insertMany([
    {
        facilityId: "Arts",
        name: "Artscape Theatre Centre",
        address: "D.F. Malan St, Foreshore, Cape Town, 8001",
        capacity: 1500,
        munCode: "CPT"
    },
    {
        facilityId: "ICC",
        name: "Durban ICC",
        address: "45 Bram Fischer Rd, Durban Central, Durban, 4001",
        capacity: 10000,
        munCode: "ETH"
    }
])

db.rooms.insertMany([
  {
    roomNo: 1,
    description: "Hall 1",
    facilityId: "Arts"
  },
  {
    roomNo: 1,
    description: "Hall 2",
    facilityId: "ICC"
  }
])

db.activities.insertMany([
  {
    activityRef: "MUS01",
    name: "Music Concert"
  },
  {
    activityRef: "EXH01",
    name: "Art Exhibition"
  }
])

db.activities.insertMany([
  {
    activityRef: "MUS01",
    name: "Music Concert"
  },
  {
    activityRef: "EXH01",
    name: "Art Exhibition"
  }
])

// writing query to retrieve and display the name of Arts facility and all the related rooms associated

db.facilities.aggregate([
  {
    $match: { facilityId: "Arts"}
  },
  {
    $lookup: {
      from: "rooms",
      localField: "facilityId",
      foreignField: "facilityId",
      as: "rooms"
    }
  },
  {
    $project: {
      "_id": 1,
      facilityId: 1,
      facilityName: "$name",
      capacity: 1,
      address: 1,
      rooms: 1
    }
  }
])

// writing query to retrieve and display a list of municipalities with an average population of 3.5 million or more

db.municipalities.aggregate([
  {
    $match: {avgPopulation: {$gte: 3500000}}
  },
  {
    $lookup: {
      from: "province",
      localField: "provinceCode",
      foreignField: "provinceCode",
      as: "provinceDet"
    }
  },
  {
    $project: {
      _id: 1,
      name: 1,
      avgPopulation: 1,
      provinceCode: 1
    }
  }
])

// Question 2.6 Retrieving and displaying the date on which a facility is used & facility details including facility 
// identity, name, capacity and address

db.uses.aggregate([
  {
    $lookup: {
      from: "facilities",
      localField: "facilityId", 
      foreignField: "facilityId",
      as: "fac_details"
    }
  },
  {
    $project: {
      _id: 0,
      useDate: 1,
      facilityId: 1,
      name: "$fac_details.name",
      capacity: "$fac_details.capacity",
      address: "$fac_details.address"
    }
  }
])

//  Writing query to retrieve and display a list of activities including activity reference codes, activity name along
// with the date on which each activity takes place as well as detailed information regarding the facility such as the 
// facility identity, facility name, capacity and address of each facility. In addition, the municipalities and province 
// in which the facility are situated should be displayed with other requested information.
db.uses.aggregate([
  {
    $lookup:{
      from: "activities",
      localField: "activityRef",
      foreignField: "activityRef",
      as: "act_details"
    }
  },
  {
    $lookup: {
      from: "facilities",
      localField: "facilityId",
      foreignField: "facilityId",
      as: "fac_details"
    }
  },
  {
    $lookup: {
      from: "municipalities",
      localField: "munCode",
      foreignField: "munCode",
      as: "mun_details"
    }
  },
  {
    $lookup: {
      from: "province",
      localField: "provinceCode",
      foreignField: "provinceCode",
      as: "prov_details"
    }
  },
  {
    $project: {
      _id: 0,
      useDate: 1,
      activityRef: "$act_details.activityRef",
      activityName: "$act_details.name",
      facilityId: "$fac_details.facilityId",
      facilityName: "$fac_details.name",
      capacity: "$fac_details.capacity",
      address: "$fac_details.address",
      municipality: "$mun_details.name",
      province: "$prov_details.name"
      
    }
  }
])
