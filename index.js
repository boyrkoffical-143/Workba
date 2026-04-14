export default function handler(req, res) {
  const { number } = req.query;

  // Demo Database
  const database = {
    "9883404018": {
      name: "Jayanta Pramanik",
      fname: "Amal pramanik",
      address: "Jirapara gangduari gangaduari garhbeta-ii jirapara Garhbeta-II paschim medinipur West Bengal 721121",
      alt: "9800032375",
      circle: "JIO WB",
      id: "479732835594",
      email: ""
    }
  };

  // Number check
  if (!number) {
    return res.status(400).json({
      status: "error",
      message: "Number required"
    });
  }

  // If found
  if (database[number]) {
    return res.status(200).json({
      status: "success",
      count: 1,
      search_time: "2ms",
      results: [
        {
          mobile: number,
          ...database[number]
        }
      ]
    });
  }

  // Not found
  return res.status(404).json({
    status: "not found"
  });
}