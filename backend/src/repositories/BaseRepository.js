class BaseREpository {
  constructor(model) {
    this.model = model;
  }

  /**
   * This method returns all documents that match the filter
   * @param {*} filter - The filter to apply to the query
   * @param {*} projection - The fields to include or exclude from the returned documents
   * @param {*} options - Additional options for the query, such as sort, limit, skip, populate, and select
   * @returns
   */
  async findAll(filter = {}, options = {}) {
    const { sort, limit, skip, populate, select } = options;
    let query = this.model.find(filter);

    if (select) query = query.select(select);
    if (sort) query = query.sort(sort);
    if (limit) query = query.limit(limit);
    if (skip) query = query.skip(skip);
    if (populate) query = query.populate(populate);

    return await query;
  }

  /**
   * This method returns a document based on its ID
   * @param {*} id - The ID of the document to find
   * @param {*} projection - The fields to include or exclude from the returned document
   * @param {*} options - Additional options for the query, such as populate and select
   * @returns
   */
  async findById(id, options = {}) {
    const { populate, select } = options;
    let query = this.model.findById(id);

    if (select) query = query.select(select);
    if (populate) query = query.populate(populate);

    return await query.exec();
  }

  async findOne(filter = {}, options = {}) {
    const { populate, select } = options;
    let query = this.model.findOne(filter);

    if (select) query = query.select(select);
    if (populate) query = query.populate(populate);

    return await query.exec();
  }

  async create(data) {
    const document = new this.model(data);
    return await document.save();
  }

  async updateById(id, data, options = {}) {
    const { new: returnNewDocument = true, runValidators = true } = options;
    return await this.model.findByIdAndUpdate(id, data, { new: returnNewDocument, runValidators });
  }

  async deleteById(id) {
    return await this.model.findByIdAndDelete(id);
  }

  async count(filter = {}) {
    return await this.model.countDocuments(filter);
  }
}

export default BaseREpository;
