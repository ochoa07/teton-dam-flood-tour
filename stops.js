const tour = {
  location: "Downtown Rexburg, Idaho",
  about: "Follow the walking route to learn how the 1976 flood shaped Rexburg. Select a stop here or scan a QR code along the route.\n\nIdaho Transportation Department historical marker 345 commemorates the flood. It is not within walking distance of downtown, but you can visit it if you would like to see the sign.",
  heroPhoto: "images/BrokenDam.webp",
  heroPhotoAlt: "The Teton Dam breaking, with water pouring through a gap in the earth embankment",
  heroPhotoCredit: "https://www.rexburg.org/o/arts/page/flood-history/",
  collaboratorIntro: "This walking tour is a project for the Museum of Rexburg.",
  collaborators: [
    {
      name: "Rexburg Museum",
      role: "Project partner",
      phone: "(208) 359-3063",
      email: "museum@rexburg.org",
    },
  ],
  contacts: [
    {
      name: "Bingham & Sons Appliances and Furniture",
      phone: "(208) 356-5851",
    },
    {
      name: "The Romance Theater",
      phone: "(208) 372-2531",
    },
    {
      name: "Madison County Courthouse",
      phone: "(208) 359-6200",
    },
    {
      name: "Rexburg Tabernacle",
      phone: "(208) 359-3020",
      email: "arts@rexburg.org",
    },
    {
      name: "Adam Luke",
      email: "lukea@byui.edu",
    },
  ],
};

// The array order is the walking order. Keep each id stable after printing its QR code.
const stops = [
  {
    id: "1",
    name: "Rexburg Museum",
    location: "35 N 1st E, Rexburg, ID 83440 (inside City Hall)",
    mapAddress: "35 N 1st E, Rexburg, ID 83440",
    story: "The Museum of Rexburg is inside City Hall. Its collection includes artifacts from Rexburg and the surrounding area, plus an exhibit on the Teton Dam and what happened after it collapsed on June 5, 1976.\n\nThe Rexburg Tabernacle was heavily damaged in the flood and needed major repairs. In 1981 the museum opened in the Tabernacle basement. The Tabernacle is being renovated again, so the museum has moved here, to 35 N 1st E.\n\nJust Add Water is the museum’s commemorative flood exhibit for the 50th anniversary. It tells how water has shaped the Upper Snake River Valley and how the 1976 flood affected people here. The exhibit is also a tribute to a community that rebuilt together, and an invitation to serve Rexburg today.",
    photo: "images/rexburg-museum.jpg",
    photoAlt: "People and cars on a hill overlooking a flooded street",
    photoCredit: "Source: BYU–Idaho Special Collections and Archives, Images Then and Now exhibit",
    audio: "audio/Rexburg museum.mp3",
  },
  {
    id: "2",
    name: "Bingham & Sons Appliances and Furniture",
    location: "11 West Main Street",
    mapAddress: "11 West Main Street, Rexburg, ID",
    story: "Bingham & Sons opened in Rexburg in 1940 and kept operating after the flood. Following the disaster, the business expanded its furniture and appliance work.\n\nElmer Bingham started the Maytag Shop in Burley, Idaho, in 1927. He moved it to Idaho Falls in 1935 and to Rexburg in 1940, when he renamed it Bingham & Sons and ran it with his sons Winston, Cliff, and Paul. A fourth son, Fay, later joined. After the Teton Dam flood, the store grew from Maytag appliances into other brands, furniture, and flooring.",
    photo: "images/bingham-sons.jpg",
    photoAlt: "Bingham & Sons Appliances and Furniture",
    photoCredit: "Source: BYU–Idaho Special Collections and Archives, Images Then and Now exhibit",
    audio: "audio/Bingham and Sons.mp3",
  },
  {
    id: "3",
    name: "The Romance Theater",
    location: "2 East Main Street",
    mapAddress: "2 East Main Street, Rexburg, ID",
    story: "The Romance Theater opened in 1917 and has offered entertainment in Rexburg for more than 100 years, through several name changes.\n\nIt was operating when the Teton Dam break in 1976. Floodwater tore through the building, leaving a water line about five feet high that can still be seen inside. The theater was heavily damaged, then restored, and remains open as a city-operated theater and event venue.",
    photo: "images/romance-theater.jpg",
    photoAlt: "The Romance Theater",
    photoCredit: "Source: BYU–Idaho Special Collections and Archives, Images Then and Now exhibit",
    audio: "audio/Romance theater.mp3",
  },
  {
    id: "4",
    name: "Madison County Courthouse",
    location: "East Main Street and Second East",
    mapAddress: "159 East Main Street, Rexburg, ID",
    story: "The courthouse is at 159 East Main Street, completed in 1920. It served as the center of Madison County government, courts, and public records. The building is listed on the National Register of Historic Places for its Beaux-Arts design and its importance to local government.\n\nIt represents more than another damaged building. County government, courts, records, and public services were based here while Rexburg dealt with evacuation, destruction, and rebuilding. Its survival connects today’s city with the Rexburg that stood before the flood.",
    photo: "images/madison-courthouse.jpg",
    photoAlt: "Flood debris piled in front of Johnson Drug and neighboring storefronts",
    photoCredit: "Source: BYU–Idaho Special Collections and Archives, Images Then and Now exhibit",
    audio: "audio/Courthouse.mp3",
  },
  {
    id: "5",
    name: "Rexburg Tabernacle",
    location: "51 N. Center Street",
    mapAddress: "51 N Center Street, Rexburg, ID",
    story: "Built in 1911 and dedicated in 1912, the Rexburg Tabernacle was a larger gathering place for members of The Church of Jesus Christ of Latter-day Saints. It has also hosted many community events.\n\nWhen the Teton Dam broke in 1976, the building was severely flooded. In 1977 it was sold to the City of Rexburg, and the community restored it. The flood museum exhibit used to be located here. The Tabernacle sits just north of Main Street and remains a historic civic landmark. A historical marker on North Center Street is said to be on this site.",
    photo: "images/rexburg-tabernacle.jpg",
    photoAlt: "People standing near flood debris outside the Anderson Portraits storefront",
    photoCredit: "Source: BYU–Idaho Special Collections and Archives, Images Then and Now exhibit",
    audio: "audio/Tabernacle.mp3",
  },
];