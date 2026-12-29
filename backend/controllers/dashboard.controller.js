const Item = require("../models/Item");

// GET /api/dashboard - Return dashboard statistics
exports.getDashboardStats = async (req, res) => {
  try {
    const [
      totalReports,
      totalLostItems,
      totalFoundItems,
      totalOpenReports,
      totalReturnedItems,
    ] = await Promise.all([
      Item.countDocuments(),
      Item.countDocuments({ reportType: "Lost" }),
      Item.countDocuments({ reportType: "Found" }),
      Item.countDocuments({ status: "Open" }),
      Item.countDocuments({ status: "Returned" }),
    ]);

    return res.status(200).json({
      totalReports,
      totalLostItems,
      totalFoundItems,
      totalOpenReports,
      totalReturnedItems,
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error while fetching dashboard statistics" });
  }
};
