class CategoryDAO():
	def __init__(self, DAO):
		self.db = DAO
		self.db.table = "categories"

	def list(self):
		query = "SELECT * FROM @table ORDER BY name ASC"
		categories = self.db.query(query).fetchall()
		return categories

	def getById(self, id):
		query = "SELECT * FROM @table WHERE id={}".format(id)
		category = self.db.query(query).fetchone()
		return category

	def add(self, category):
		name = category['name']
		description = category.get('description', '')
		
		query = "INSERT INTO @table (name, description) VALUES('{}', '{}');".format(name, description)
		self.db.commit()
		return self.db.query("SELECT * FROM @table ORDER BY id DESC LIMIT 1").fetchone()

	def update(self, category, id):
		name = category['name']
		description = category.get('description', '')
		
		query = "UPDATE @table SET name='{}', description='{}' WHERE id={}".format(name, description, id)
		self.db.commit()
		return self.getById(id)

	def delete(self, id):
		query = "DELETE FROM @table WHERE id={}".format(id)
		self.db.commit()
		return query
