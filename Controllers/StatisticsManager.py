from Models.StatisticsDAO import StatisticsDAO

class StatisticsManager():
	def __init__(self, DAO):
		self.dao = StatisticsDAO(DAO)

	def getOverallStats(self):
		return self.dao.getOverallStats()

	def getBookPopularityStats(self):
		return self.dao.getBookPopularityStats()

	def getUserActivityStats(self):
		return self.dao.getUserActivityStats()

	def getAvailabilityStats(self):
		return self.dao.getAvailabilityStats()
