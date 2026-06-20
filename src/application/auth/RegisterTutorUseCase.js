class RegisterTutorUseCase {
    constructor({ userFactory, userRepository }) {
      this.userFactory = userFactory;
      this.userRepository = userRepository;
    }
  
    async execute(input) {
      const user = await this.userFactory.createTutor(input);
      const savedUser = await this.userRepository.save(user);
  
      return { user: savedUser };
    }
  }
  
  module.exports = RegisterTutorUseCase;
