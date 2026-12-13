import BaseREpository from "./BaseRepository";
import UserModel from "../models/UserModel";

class UserRepository extends BaseREpository {
  constructor() {
    super(UserModel);
  }

  /**
   * This method returns a user document based on the email provided
   * @param {*} email - The email of the user to find
   * @param {*} projection - The fields to include or exclude from the returned document
   * @param {*} options - Additional options for the query, such as populate and select
   * @returns
   */
  async findByEmail(email, options = {}) {
    const { populate, select } = options;
    let query = this.model.findOne({ email });

    if (select) query = query.select(select);
    if (populate) query = query.populate(populate);

    return await query.exec();
  }

  async emailExists(email) {
    const user = await this.model.email({ email });

    return Boolean(user);
  }

  async findByUserName(username, options = {}) {
    const { populate, select } = options;
    let query = this.model.findOne({ username });

    if (select) query = query.select(select);
    if (populate) query = query.populate(populate);

    return await query.exec();
  }
}

export default UserRepository;
