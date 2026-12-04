using System;
import NUnit.Framework;
using OpenQA.Selenium;
using OpenQA.Selenium.Chrome;
using OpenQA.Selenium.Support.UI;

namespace SeleniumTests
{
    [TestFixture]
    public class SeleniumCSharpTest
    {
        private IWebDriver driver;

        [SetUp]
        public void Setup()
        {
            var options = new ChromeOptions();
            options.AddArgument("--headless");
            driver = new ChromeDriver(options);
        }

        [Test]
        public void TestLoginProcess()
        {
            driver.Navigate().GoToUrl("https://the-internet.herokuapp.com/login");

            // Define elements
            IWebElement username = driver.FindElement(By.Id("username"));
            IWebElement password = driver.FindElement(By.Name("password"));
            IWebElement submit = driver.FindElement(By.CssSelector("button[type='submit']"));

            // Perform inputs
            username.SendKeys("tomsmith");
            password.SendKeys("SuperSecretPassword!");
            submit.Click();

            // Explicit wait
            var wait = new WebDriverWait(driver, TimeSpan.FromSeconds(10));
            var successBanner = wait.Until(d => d.FindElement(By.ClassName("flash.success")));

            // Assert
            Assert.IsTrue(successBanner.Displayed);
            Assert.IsTrue(successBanner.Text.Contains("You logged into a secure area!"));
        }

        [TearDown]
        public void Teardown()
        {
            if (driver != null)
            {
                driver.Quit();
                driver.Dispose();
            }
        }
    }
}
